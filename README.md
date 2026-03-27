# 尊爵房產AI套利系統 - Streamlit 除錯修正版

這版已將 React/TypeScript 主程式預先打包成單一內嵌 JS，
避免在 Streamlit iframe 裡再用 Babel 即時轉譯，穩定度更高。

## 檔案內容
- `app.py`：Streamlit 主程式
- `index.html`：已內嵌打包後 JS 的單頁檔
- `requirements.txt`：Python 套件需求
- `README.md`：部署說明

## 本機執行
```bash
pip install -r requirements.txt
streamlit run app.py
```

## 部署到 Streamlit Community Cloud
1. 建立 GitHub Repository
2. 把本資料夾全部檔案上傳到 Repository 根目錄
3. 到 Streamlit Community Cloud
4. 點 `Create app`
5. Repository 選你的 GitHub 專案
6. Branch 選 `main`
7. Main file path 填 `app.py`
8. 按 `Deploy`

## 備註
- 這版仍使用 Tailwind CDN 載入樣式，所以部署時需要能連外
- 但 React、ReactDOM、lucide-react 與主程式已不再依賴外部 JS CDN
