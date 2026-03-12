from flask import Flask, request, jsonify
import yt_dlp
import os
import uuid

app = Flask(__name__)

# Para o teste local, vamos fazer o Python salvar direto na pasta do Node.js
# No Docker, eles vão compartilhar um Volume chamado /data
DOWNLOAD_FOLDER = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'backend-node', 'uploads'))

# Garante que a pasta existe
os.makedirs(DOWNLOAD_FOLDER, exist_ok=True)

@app.route('/api/download-music', methods=['POST'])
def download_music():
    data = request.get_json()
    
    if not data or 'url' not in data:
        return jsonify({"error": "A URL do video/musica e obrigatoria"}), 400

    url = data['url']
    
    # Gera um nome de arquivo unico usando UUID
    file_id = uuid.uuid4().hex
    # O yt-dlp substitui o %(ext)s pela extensao final (mp3)
    output_template = os.path.join(DOWNLOAD_FOLDER, f"{file_id}.%(ext)s")

    # Configuracoes pesadas do yt-dlp
    ydl_opts = {
        'format': 'bestaudio/best',
        'outtmpl': output_template,
        'noplaylist': True,
        'quiet': False,
        'postprocessors': [{
            'key': 'FFmpegExtractAudio',
            'preferredcodec': 'mp3',
            'preferredquality': '192',
        }],
    }

    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            # Baixa e extrai as informacoes
            info_dict = ydl.extract_info(url, download=True)
            video_title = info_dict.get('title', 'Musica Desconhecida')
            
            # O arquivo final gerado pelo ffmpeg
            final_filename = f"{file_id}.mp3"
            
            return jsonify({
                "message": "Download concluido com sucesso",
                "musicPath": final_filename,
                "musicTitle": video_title
            }), 200

    except Exception as e:
        print(f"Erro no yt-dlp: {str(e)}")
        return jsonify({"error": f"Falha ao baixar a musica: {str(e)}"}), 500

if __name__ == '__main__':
    # Roda na porta 5000 para nao conflitar com o Node.js (3000)
    app.run(host='0.0.0.0', port=5000, debug=True)