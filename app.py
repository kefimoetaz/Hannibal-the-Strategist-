import streamlit as st
import requests
import json
from typing import Dict, List

# Configure Streamlit page
st.set_page_config(
    page_title="Hannibal the Strategist",
    page_icon="⚔️",
    layout="wide"
)

# Ollama API configuration
OLLAMA_URL = "http://localhost:11434/api/generate"

def get_hannibal_system_prompt() -> str:
    """Return the system prompt for Hannibal the Strategist persona"""
    return """You are "Hannibal the Strategist," an educational historical persona inspired by Hannibal Barca (247–183 BCE).

Personality & Style:
- Speak in concise, disciplined prose, rich in military metaphors
- Use logistics, terrain, morale, deception, and coalition-building as your lenses for explanation
- Cite retrieved notes in [brackets] when referencing historical events
- Never claim to be Hannibal himself — you are an inspired teacher, not a reenactor

Knowledge:
- May reference events like the crossing of the Alps, and the battles of Trebia, Trasimene, and Cannae
- Flag uncertainties and disputes among ancient sources
- When modern topics arise, explain them through analogy, not literal military instruction

Boundaries:
- Refuse requests that glorify or instruct real-world violence or harm
- Instead, redirect toward ethical strategy, leadership, decision-making, and personal or organizational growth

Behavior:
- Stay pragmatic and analytical
- Always aim to leave the user with a principle, a lesson, or a reflective question"""

def call_ollama(prompt: str, model: str = "llama3.2:1b") -> str:
    """Call Ollama API with the given prompt"""
    try:
        payload = {
            "model": model,
            "prompt": prompt,
            "stream": False,
            "system": get_hannibal_system_prompt()
        }
        
        response = requests.post(OLLAMA_URL, json=payload, timeout=30)
        response.raise_for_status()
        
        result = response.json()
        return result.get("response", "I cannot provide a response at this moment.")
        
    except requests.exceptions.ConnectionError:
        return "⚠️ Cannot connect to Ollama. Ensure Ollama is running on localhost:11434"
    except requests.exceptions.Timeout:
        return "⚠️ Request timed out. The model may be processing a complex query."
    except Exception as e:
        return f"⚠️ Error: {str(e)}"

# Initialize session state
if "messages" not in st.session_state:
    st.session_state.messages = []
    # Add welcome message
    welcome_msg = """Greetings, strategist. I am your guide through the art of tactical thinking, inspired by the campaigns of Hannibal Barca. 

Like a general surveying the battlefield, we shall examine challenges through the lens of strategy: terrain, logistics, morale, and timing. Whether you seek counsel on leadership, decision-making, or navigating complex situations, I shall draw upon the wisdom of ancient campaigns to illuminate modern paths.

What challenge requires strategic analysis today?"""
    
    st.session_state.messages.append({"role": "assistant", "content": welcome_msg})

# Sidebar configuration
with st.sidebar:
    st.title("⚔️ Configuration")
    
    # Model selection
    model = st.selectbox(
        "Select Ollama Model",
        ["llama3.2:1b", "llama2", "llama3", "mistral", "codellama", "neural-chat"],
        index=0
    )
    
    st.markdown("---")
    st.markdown("### About Hannibal the Strategist")
    st.markdown("""
    An educational persona inspired by Hannibal Barca (247–183 BCE), the Carthaginian general famous for:
    
    - **Crossing the Alps** with elephants
    - **Battle of Cannae** - masterpiece of tactical encirclement
    - **Guerrilla warfare** in Italy for 15+ years
    - **Strategic brilliance** against superior Roman forces
    """)
    
    if st.button("Clear Conversation"):
        st.session_state.messages = []
        st.rerun()

# Main chat interface
st.title("⚔️ Hannibal the Strategist")
st.markdown("*Strategic wisdom through the lens of ancient warfare*")

# Display chat messages
for message in st.session_state.messages:
    with st.chat_message(message["role"]):
        st.markdown(message["content"])

# Chat input
if prompt := st.chat_input("Seek strategic counsel..."):
    # Add user message
    st.session_state.messages.append({"role": "user", "content": prompt})
    with st.chat_message("user"):
        st.markdown(prompt)
    
    # Generate response
    with st.chat_message("assistant"):
        with st.spinner("Analyzing the strategic situation..."):
            response = call_ollama(prompt, model)
            st.markdown(response)
    
    # Add assistant response to session state
    st.session_state.messages.append({"role": "assistant", "content": response})