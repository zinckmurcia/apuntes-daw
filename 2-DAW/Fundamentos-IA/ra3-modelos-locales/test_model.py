# test_model.py
from openai import OpenAI

client = OpenAI(
    base_url="http://127.0.0.1:8080/v1",          # nuestro servidor local
    api_key="no-key"                               # el campo es obligatorio, pero no se valida sin --api-key
)

completion = client.chat.completions.create(
    model="qwen-coder",                    # el alias configurado con -a; aquí da igual el valor
    messages=[
        {"role": "system", "content": "Eres un asistente de programación conciso y directo."},
        {"role": "user", "content": "Escribe una función que invierta una cadena."}
    ],
    temperature=0.4,
    max_tokens=300
)

print(completion.choices[0].message.content.strip())