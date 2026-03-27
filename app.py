from pathlib import Path
import streamlit as st
import streamlit.components.v1 as components

st.set_page_config(
    page_title="尊爵房產AI套利系統",
    layout="wide",
)

html_file = Path(__file__).with_name("index.html")

if html_file.exists():
    html_content = html_file.read_text(encoding="utf-8")
    components.html(html_content, height=2600, scrolling=True)
else:
    st.error("找不到 index.html，請確認它與 app.py 在同一層。")
