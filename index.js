const express = require('express');
const axios = require('axios');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', async (req, res) => {
  try {
    // Dog APIからランダムな犬の画像を取得
    const response = await axios.get('https://dog.ceo/api/breeds/image/random');
    const imageUrl = response.data.message;

    // ブラウザへHTMLを返す
    res.send(`
      <!DOCTYPE html>
      <html lang="ja">
      head>
        <meta charset="UTF-8">
        <title>Dog API Demo</title>
        <style>
          body { font-family: sans-serif; text-align: center; padding-top: 50px; }
          img { max-width: 400px; border-radius: 10px; margin-bottom: 20px; }
          button { padding: 10px 20px; font-size: 16px; cursor: pointer;}
        </style>   
				</head>
        <body>
					<h1>🐶 ランダム犬画像表示 API</h1>
						<div>
              <img src="${imageUrl}" alt="Dog Image">
            </div>
            <button onclick="location.reload()">別の画像を見る</button>
          </body>
          </html>
        `);
    	} catch (error) {
        console.error(error);
        res.status(500).send('APIからのデータ取得に失敗しました。');
    	}
		});

		app.listen(PORT, () => {
    	console.log(`Server is running on http://localhost:${PORT}`);
		});