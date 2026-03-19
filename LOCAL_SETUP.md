# Local Setup Guide

This guide explains how to run the Chrome extension and the backend locally for development.

## Prerequisites

- Google Chrome
- Python 3.10+ installed
- `pip`
- Access to the Zinnia Jira Service Management portal

## 1. Clone or open the project

Open the project folder:

`chrome_extention_v3`

## 2. Install backend dependencies

```bash
cd backend
pip install -r requirements.txt
```

If you want to keep dependencies isolated, create and activate a virtual environment first.

### On Windows PowerShell

```powershell
cd backend
python -m venv venv
.\\venv\\Scripts\\Activate.ps1
pip install -r requirements.txt
```

### On macOS / Linux

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

## 3. Start the backend

From the `backend` folder:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend URLs:

- `http://localhost:8000`
- `http://localhost:8000/docs`

## 4. Load the Chrome extension

1. Open Chrome and go to `chrome://extensions/`
2. Turn on Developer mode
3. Click `Load unpacked`
4. Select the project root folder `chrome_extention_v3`

## 5. Test the extension

1. Open this portal URL:

`https://zinnia.atlassian.net/servicedesk/customer/portal/3/group/67`

2. Open or create a request form.
3. Type in the Summary field.
4. Type in the Description field.
5. Use the popup `Ping backend` button to verify backend connectivity.

## 6. Expected behavior

- The floating panel appears on the Jira portal.
- Summary and description are captured in real time.
- The popup can reach the backend ping endpoint.
- Suggestion flow is ready for the future `/suggest` backend logic.

## Troubleshooting

- If the extension does not load, refresh the portal page after loading it.
- If backend calls fail, ensure `uvicorn` is running on port `8000`.
- If the floating panel does not appear, confirm you are on the exact portal URL.

## Git ignore note

The repository includes a `.gitignore` file so local-only files stay out of commits.

- `backend/venv/`
- `venv/`
- `__pycache__/`
- editor folders like `.vscode/`


