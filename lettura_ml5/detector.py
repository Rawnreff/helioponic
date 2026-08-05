from flask import Flask, request, jsonify
import tensorflow as tf
import numpy as np
from PIL import Image, ImageOps
import os, json, sys
from datetime import datetime
import base64
import io
from io import BytesIO
from pymongo import MongoClient
import threading
import time

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
MONGO_DB = os.getenv("MONGO_DB", "helioponic")

# Indonesian Translation & Information Tables
CLASS_SYMPTOMS = {
    'healthy': 'Tanaman terlihat segar, daun hijau merata tanpa bercak atau cacat fisik.',
    'bacterial_leaf_spot': 'Gejala diawali dengan adanya bercak-bercak kecil berair pada bagian bawah daun. Bercak ini kemudian melebar, berubah warna menjadi cokelat gelap atau kehitaman dengan lingkaran berwarna kuning di sekelilingnya (efek mata kodok). Pada kondisi parah, bercak akan menyatu menyebabkan seluruh daun menjadi busuk, kering, lalu mati.',
    'powdery_mildey': 'Gejala ditandai dengan munculnya lapisan putih keabu-abuan menyerupai tepung halus di permukaan atas maupun bawah daun. Daun yang terkena akan melengkung ke atas, menguning secara bertahap, menjadi rapuh, dan akhirnya mengering atau mati.',
    'soft_rot': 'Gejala dimulai dari munculnya area basah berair pada bagian pangkal daun dekat tanah atau batang. Daun dan batang tanaman akan berubah menjadi lunak, berlendir, lemas, layu dengan cepat, serta mengeluarkan bau busuk menyengat khas pembusukan bakteri.',
    'tipburn': 'Gejala berupa tepi atau ujung-ujung daun muda yang berubah warna menjadi kecokelatan hingga hitam mengering seperti hangus terbakar. Kondisi ini disebabkan ketidakmampuan tanaman mentranspor kalsium secara memadai ke sel-sel daun muda yang tumbuh cepat.'
}

CLASS_DESCRIPTION_ID = {
    'healthy': 'Selada dalam kondisi sehat dan segar.',
    'bacterial_leaf_spot': 'Penyakit Bercak Daun Bakteri (Mata Kodok)',
    'powdery_mildey': 'Penyakit Embun Tepung (Bercak Putih)',
    'soft_rot': 'Penyakit Busuk Lunak (Daun Lemas/Busuk/Layu)',
    'tipburn': 'Penyakit Ujung Daun Terbakar (Tipburn)'
}

CLASS_RECOMMENDATION_ID = {
    'healthy': 'Lanjutkan pemantauan nutrisi dan kondisi air secara berkala.',
    'bacterial_leaf_spot': 'Segera pisahkan (isolasi) tanaman yang terinfeksi. Semprot dengan bakterisida berbahan aktif tembaga sesuai petunjuk. Pastikan ventilasi udara baik, kurangi kelembapan lingkungan sekitar, dan hindari melakukan penyiraman langsung ke permukaan daun (gunakan penyiraman bawah/tetes).',
    'powdery_mildey': 'Pangkas daun yang terinfeksi parah dan musnahkan. Aplikasikan fungisida (seperti minyak neem, campuran air-baking soda, atau fungisida belerang/tembaga). Pastikan kelembapan dikurangi dengan memperlebar jarak tanam dan meningkatkan ventilasi udara.',
    'soft_rot': 'Cabut dan buang segera tanaman yang sakit karena infeksi menyebar sangat cepat. Bersihkan wadah media tanam bekas tanaman tersebut dengan disinfektan. Kurangi tingkat kelembapan air/nutrisi, perbaiki sirkulasi drainase, dan pastikan tanaman tidak terluka secara mekanis.',
    'tipburn': 'Jaga agar pH air nutrisi stabil di kisaran 5.5 - 6.5. Tambahkan suplemen Kalsium (Ca) ke dalam larutan nutrisi secara seimbang. Gunakan kipas angin di sekitar area tanam untuk meningkatkan aliran udara (sirkulasi) guna menyeimbangkan laju penguapan tanaman.'
}

UPLOAD_DIR = r'C:\xampp\htdocs\esp32-stream-backend\uploads'
app = Flask(__name__)

# Load model
try:
    print("🔄 Loading model...")
    model_path = os.path.join(os.path.dirname(__file__), "model", "model_klasifikasi_finetuned_5class.h5")
    
    # Fallback jika file tidak ada
    if not os.path.exists(model_path):
        model_path = os.path.join(os.path.dirname(__file__), "model", "model_klasifikasi_selada_5class.h5")
    
    model = tf.keras.models.load_model(model_path)
    
    # Load class labels
    labels_path = os.path.join(os.path.dirname(__file__), "class_labels.json")
    with open(labels_path, "r") as f:
        class_names = json.load(f)
    
    print(f"✅ Model loaded successfully from: {model_path}")
    print(f"✅ Classes: {class_names}")
    print(f"✅ Model input shape: {model.input_shape}")
    print(f"✅ Model output shape: {model.output_shape}")
    
except FileNotFoundError as e:
    print(f"❌ File tidak ditemukan: {e}")
    print(f"💡 Pastikan file model dan class_labels.json ada di folder yang benar")
    sys.exit(1)
except Exception as e:
    print(f"❌ Gagal memuat model: {e}")
    sys.exit(1)

# Mapping emoji untuk setiap class
CLASS_EMOJI = {
    'healthy': '✅',
    'bacterial_leaf_spot': '🦠',
    'powdery_mildey': '⚪',
    'soft_rot': '💧',
    'tipburn': '🔥'
}

# Mapping deskripsi untuk setiap penyakit
CLASS_DESCRIPTION = {
    'healthy': 'Selada dalam kondisi sehat',
    'bacterial_leaf_spot': 'Penyakit bercak daun bakteri (Mata Kodok)',
    'powdery_mildey': 'Penyakit embun tepung (Bercak Putih)',
    'soft_rot': 'Penyakit busuk lunak (Daun Lemas/Busuk/Layu)',
    'tipburn': 'Penyakit ujung daun terbakar'
}

# Rekomendasi penanganan
CLASS_RECOMMENDATION = {
    'healthy': 'Lanjutkan perawatan rutin',
    'bacterial_leaf_spot': 'Isolasi tanaman terinfeksi, gunakan bakterisida, perbaiki sirkulasi udara',
    'powdery_mildey': 'Semprot fungisida, kurangi kelembaban, tingkatkan sirkulasi udara',
    'soft_rot': 'Buang tanaman terinfeksi, hindari penyiraman berlebih, perbaiki drainase',
    'tipburn': 'Atur kelembaban, perbaiki ventilasi, pastikan nutrisi kalsium cukup'
}

@app.route("/", methods=["GET"])
def home():
    """Health check endpoint"""
    return jsonify({
        "status": "online",
        "message": "Lettuce Disease Detection API",
        "version": "2.0",
        "classes": class_names,
        "endpoints": {
            "/detect": "POST - Deteksi penyakit dari gambar",
            "/health": "GET - Status server",
            "/classes": "GET - Daftar kelas yang tersedia"
        }
    })

@app.route("/health", methods=["GET"])
def health():
    """Server health check"""
    return jsonify({
        "status": "healthy",
        "model_loaded": model is not None,
        "classes_count": len(class_names),
        "timestamp": datetime.now().isoformat()
    })

@app.route("/classes", methods=["GET"])
def get_classes():
    """Get available classes"""
    classes_info = []
    for cls in class_names:
        classes_info.append({
            "name": cls,
            "emoji": CLASS_EMOJI.get(cls, "🌿"),
            "description": CLASS_DESCRIPTION.get(cls, "Tidak ada deskripsi"),
            "recommendation": CLASS_RECOMMENDATION.get(cls, "Tidak ada rekomendasi")
        })
    
    return jsonify({
        "classes": classes_info,
        "total": len(class_names)
    })

@app.route("/detect", methods=["POST"])
def detect():
    """
    Endpoint untuk deteksi penyakit selada dari gambar
    
    Request Body (JSON):
    {
        "filename": "image_20240315_123456.jpg"
    }
    
    Response:
    {
        "success": true,
        "result": "healthy",
        "confidence": 0.95,
        "all_predictions": {...},
        "description": "...",
        "recommendation": "...",
        "emoji": "✅"
    }
    """
    try:
        # Get data from request
        data = request.get_json()
        
        if not data:
            return jsonify({"error": "Request body kosong"}), 400
        
        image_filename = data.get("filename")

        if not image_filename:
            return jsonify({"error": "Parameter 'filename' tidak ditemukan"}), 400

        # Construct full path
        full_path = os.path.join(UPLOAD_DIR, image_filename)
        
        if not os.path.exists(full_path):
            print(f"❌ File tidak ditemukan di: {full_path}")
            return jsonify({
                "error": "File gambar tidak ditemukan",
                "path": full_path
            }), 404

        # Load and preprocess image (fix EXIF orientation to prevent flipped/mirrored images)
        print(f"🔄 Processing image: {image_filename}")
        img = Image.open(full_path).convert("RGB")
        img = ImageOps.exif_transpose(img)
        img = img.resize((224, 224))
        img_array = np.expand_dims(np.array(img) / 255.0, axis=0)

        # Predict
        predictions = model.predict(img_array, verbose=0)[0]
        
        # Get predicted class
        predicted_idx = int(np.argmax(predictions))
        predicted_class = class_names[predicted_idx]
        confidence = float(predictions[predicted_idx])
        
        # Get all predictions as dictionary
        all_predictions = {}
        for idx, prob in enumerate(predictions):
            all_predictions[class_names[idx]] = float(prob)
        
        # Sort predictions by confidence
        sorted_predictions = sorted(
            all_predictions.items(), 
            key=lambda x: x[1], 
            reverse=True
        )
        
        # Top 3 predictions
        top3_predictions = [
            {
                "class": cls,
                "confidence": conf,
                "percentage": f"{conf*100:.2f}%"
            }
            for cls, conf in sorted_predictions[:3]
        ]
        
        # Get emoji, description, symptoms, recommendation
        CONFIDENCE_THRESHOLD = 0.60
        if confidence < CONFIDENCE_THRESHOLD:
            predicted_class = "not_detected"
            emoji = "❌"
            description = "Tanaman Tidak Terdeteksi"
            recommendation = "Arahkan kamera tepat ke daun tanaman selada secara dekat (close-up/makro) dan pastikan pencahayaan cukup serta lensa kamera fokus."
            symptoms = "Model AI mendeteksi objek dengan tingkat keyakinan sangat rendah (di bawah 60%). Ini terjadi karena kamera terlalu jauh, merekam latar belakang non-selada, atau gambar goyang/blur."
            is_healthy = True
            severity = "Normal"
        else:
            emoji = CLASS_EMOJI.get(predicted_class, "🌿")
            description = CLASS_DESCRIPTION_ID.get(predicted_class, CLASS_DESCRIPTION.get(predicted_class, "Tidak ada deskripsi"))
            recommendation = CLASS_RECOMMENDATION_ID.get(predicted_class, CLASS_RECOMMENDATION.get(predicted_class, "Tidak ada rekomendasi"))
            symptoms = CLASS_SYMPTOMS.get(predicted_class, "Tidak terdeteksi gejala penyakit luar biasa.")
            
            # Determine health status
            is_healthy = predicted_class == 'healthy'
            severity = "Normal" if is_healthy else ("Ringan" if confidence < 0.7 else ("Sedang" if confidence < 0.85 else "Parah"))
        
        # Log result
        print(f"✅ Deteksi: {predicted_class} {emoji} ({confidence*100:.2f}%) untuk {image_filename}")
        
        # Format top 3 predictions dengan aman
        top3_list = [f"{p['class']} ({p['percentage']})" for p in top3_predictions]
        print(f"   Top 3: {', '.join(top3_list)}")
        
        # Response
        response = {
            "success": True,
            "timestamp": datetime.now().isoformat(),
            "filename": image_filename,
            
            # Main prediction
            "result": predicted_class,
            "confidence": confidence,
            "confidence_percentage": f"{confidence*100:.2f}%",
            
            # Additional info
            "emoji": emoji,
            "description": description,
            "recommendation": recommendation,
            "symptoms": symptoms,
            "is_healthy": is_healthy,
            "severity": severity,
            
            # All predictions
            "all_predictions": all_predictions,
            "top3_predictions": top3_predictions,
            
            # Metadata
            "total_classes": len(class_names),
            "model_version": "2.0"
        }
        
        return jsonify(response), 200

    except Image.UnidentifiedImageError:
        print(f"❌ File bukan gambar valid: {image_filename}")
        return jsonify({
            "error": "File bukan gambar yang valid",
            "filename": image_filename
        }), 400
        
    except Exception as e:
        print(f"❌ Error saat processing: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({
            "error": str(e),
            "type": type(e).__name__
        }), 500

@app.route("/batch-detect", methods=["POST"])
def batch_detect():
    """
    Endpoint untuk deteksi multiple gambar sekaligus
    
    Request Body (JSON):
    {
        "filenames": ["image1.jpg", "image2.jpg", ...]
    }
    """
    try:
        data = request.get_json()
        filenames = data.get("filenames", [])
        
        if not filenames:
            return jsonify({"error": "Parameter 'filenames' kosong"}), 400
        
        results = []
        
        for filename in filenames:
            full_path = os.path.join(UPLOAD_DIR, filename)
            
            if not os.path.exists(full_path):
                results.append({
                    "filename": filename,
                    "success": False,
                    "error": "File tidak ditemukan"
                })
                continue
            
            try:
                # Process image (fix EXIF orientation to prevent flipped/mirrored images)
                img = Image.open(full_path).convert("RGB")
                img = ImageOps.exif_transpose(img)
                img = img.resize((224, 224))
                img_array = np.expand_dims(np.array(img) / 255.0, axis=0)
                
                # Predict
                predictions = model.predict(img_array, verbose=0)[0]
                predicted_idx = int(np.argmax(predictions))
                predicted_class = class_names[predicted_idx]
                confidence = float(predictions[predicted_idx])
                
                # Check confidence threshold to identify "not_detected"
                CONFIDENCE_THRESHOLD = 0.60
                if confidence < CONFIDENCE_THRESHOLD:
                    results.append({
                        "filename": filename,
                        "success": True,
                        "result": "not_detected",
                        "confidence": confidence,
                        "emoji": "❌",
                        "description": "Tanaman Tidak Terdeteksi"
                    })
                else:
                    results.append({
                        "filename": filename,
                        "success": True,
                        "result": predicted_class,
                        "confidence": confidence,
                        "emoji": CLASS_EMOJI.get(predicted_class, "🌿")
                    })
                
            except Exception as e:
                results.append({
                    "filename": filename,
                    "success": False,
                    "error": str(e)
                })
        
        return jsonify({
            "success": True,
            "total": len(filenames),
            "processed": len(results),
            "results": results
        }), 200
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.errorhandler(404)
def not_found(error):
    return jsonify({
        "error": "Endpoint tidak ditemukan",
        "available_endpoints": ["/", "/detect", "/batch-detect", "/health", "/classes"]
    }), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({
        "error": "Internal server error",
        "message": str(error)
    }), 500

def analyze_image(image_bytes):
    try:
        img = Image.open(BytesIO(image_bytes)).convert("RGB")
        # Fix EXIF orientation (prevents mirrored/sideways/flipped camera inputs)
        img = ImageOps.exif_transpose(img)
        img = img.resize((224, 224))
        
        img_array = np.expand_dims(np.array(img) / 255.0, axis=0)
        
        predictions = model.predict(img_array, verbose=0)[0]
        predicted_idx = int(np.argmax(predictions))
        predicted_class = class_names[predicted_idx]
        confidence = float(predictions[predicted_idx])
        
        # Check confidence threshold to identify "Tanaman Tidak Terdeteksi" (low confidence on background/unclear objects)
        CONFIDENCE_THRESHOLD = 0.60
        if confidence < CONFIDENCE_THRESHOLD:
            return {
                "result": "not_detected",
                "confidence": confidence,
                "emoji": "❌",
                "description": "Tanaman Tidak Terdeteksi",
                "recommendation": "Arahkan kamera tepat ke daun tanaman selada secara dekat (close-up/makro) dan pastikan pencahayaan cukup serta lensa kamera fokus.",
                "symptoms": "Model AI mendeteksi objek dengan tingkat keyakinan sangat rendah (di bawah 60%). Ini terjadi karena kamera terlalu jauh, merekam latar belakang non-selada, atau gambar goyang/blur.",
                "is_healthy": True
            }
        
        emoji = CLASS_EMOJI.get(predicted_class, "🌿")
        description = CLASS_DESCRIPTION_ID.get(predicted_class, CLASS_DESCRIPTION.get(predicted_class, "Tidak ada deskripsi"))
        recommendation = CLASS_RECOMMENDATION_ID.get(predicted_class, CLASS_RECOMMENDATION.get(predicted_class, "Tidak ada rekomendasi"))
        symptoms = CLASS_SYMPTOMS.get(predicted_class, "Tidak terdeteksi gejala penyakit luar biasa.")
        
        is_healthy = predicted_class == 'healthy'
        
        return {
            "result": predicted_class,
            "confidence": confidence,
            "emoji": emoji,
            "description": description,
            "recommendation": recommendation,
            "symptoms": symptoms,
            "is_healthy": is_healthy
        }
    except Exception as e:
        print(f"❌ Error during image analysis: {e}")
        return None


def start_db_polling():
    def poll():
        print(f"📡 Connecting to MongoDB for camera frame polling: {MONGO_URI}...")
        try:
            client = MongoClient(MONGO_URI)
            db = client[MONGO_DB]
            print("✅ MongoDB connection for AI analysis established.")
        except Exception as e:
            print(f"❌ Failed to connect to MongoDB in AI poller: {e}")
            return

        while True:
            try:
                frame = db.camera_frames.find_one(sort=[("timestamp", -1)])
                if frame:
                    frame_id = frame["_id"]
                    device_id = frame.get("device_id", "HELIO_001")
                    img_base64 = frame["image_base64"]
                    
                    if "," in img_base64:
                        img_base64 = img_base64.split(",")[1]
                        
                    image_bytes = base64.b64decode(img_base64)
                    
                    print(f"🤖 Processing new frame from DB for device {device_id}...")
                    analysis_res = analyze_image(image_bytes)
                    
                    if analysis_res:
                        analysis_res["device_id"] = device_id
                        analysis_res["timestamp"] = datetime.now()
                        
                        db.camera_analysis.insert_one(analysis_res)
                        print(f"✅ Saved analysis result: {analysis_res['result']} (conf: {analysis_res['confidence']:.2f})")
                    
                    # Delete all frames for this device to prevent backlog accumulation and storage bloat
                    db.camera_frames.delete_many({"device_id": device_id})
                    print("🧹 Frame backlog cleaned from DB.")
                    
            except Exception as e:
                print(f"⚠️ Error in AI DB Poller Loop: {e}")
                
            time.sleep(1)

    t = threading.Thread(target=poll, daemon=True)
    t.start()

if __name__ == "__main__":
    print("="*70)
    print("🚀 Starting Lettuce Disease Detection Server")
    print("="*70)
    print(f"📁 Upload directory: {UPLOAD_DIR}")
    print(f"🤖 Model classes: {class_names}")
    print(f"🌐 Server running on http://0.0.0.0:5000")
    print("="*70)
    
    start_db_polling()
    app.run(host="0.0.0.0", port=5000, debug=True, use_reloader=False)