background-remover/
├── app/
│ ├── **init**.py
│ ├── main.py # The FastAPI entry point
│ ├── model.py # Logic to load model and process image
│ ├── schemas.py # Pydantic models (input/output validation)
│ └── utils.py # Helper functions (image resizing, etc.)
├── tests/
│ ├── **init**.py
│ └── test_api.py # Pytest tests to ensure API works
├── notebooks/
│ └── experimentation.ipynb # Where you test the model before putting it in the app
├── Dockerfile # The instructions to build the container
├── requirements.txt # Python dependencies
├── .dockerignore # Files to exclude from the container
├── .github/
│ └── workflows/
│ └── ci.yml # GitHub Actions configuration
└── README.md # The most important file for your CV

how to run the server:

1. install all dependencies

- pip install -r requirements.txt
- however, if you have already worked with tools like opencv or streamlit, installing rebmg might crack them, since it needs a new version of numpy and teh other tools stick with the older one
  therefore, in this case, install it by creating a virtual environment:

# 1. Create a virtual environment named 'venv'

python3 -m venv venv

# 2. Activate it (your terminal prompt should change to include '(venv)')

source venv/bin/activate

# 3. Now install the requirements INSIDE this sandbox

pip install --upgrade pip
pip install -r requirements.txt

Note: If you close your terminal, you must run source venv/bin/activate again before working on this project.

2. start the server:
   docker build -t background-remover .
   docker run -p 8000:8000 background-remover

3. open:
   http://127.0.0.1:8000

for backend testing:
http://127.0.0.1:8000/docs
Click POST /remove-bg -> Try it out.
Upload an image, select fast, and click Execute.


./tests/test_api.py - is used to check the response of the api, whether it will return 200 OK or not
1) in order to check itm you must have pytest: 
pip install pytest httpx
2) run pytest: 
pytest
3) if you get 1 passed, then it means that the api is working correctly
the expected code: 
============================= test session starts ==============================
platform darwin -- Python 3.11.14, pytest-9.0.2, pluggy-1.6.0
rootdir: /Users/hixie/Desktop/background-removal
plugins: anyio-4.12.0
collected 1 item                                                   

tests/test_api.py .                                          [100%]

======================== 1 passed in 0.97s =========================
