# 尊爵房產AI套利系統 - Streamlit 版

這是由 React 版邏輯改寫成的 Streamlit 專案，可直接上傳到 GitHub 後部署到 Streamlit Cloud。

## 檔案結構

- `streamlit_app.py`：主程式
- `requirements.txt`：相依套件

## 本機執行

```bash
pip install -r requirements.txt
streamlit run streamlit_app.py
```

## 部署到 Streamlit Cloud

1. 將此資料夾上傳到 GitHub 儲存庫
2. 到 Streamlit Cloud 建立新 app
3. Repository 選你的 GitHub 專案
4. Main file path 填入 `streamlit_app.py`
5. Deploy

## 注意

此版本使用內建模擬資料，不需要 API Key。
