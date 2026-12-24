
import ollama

response = ollama.chat(
    model='qwen3:1.7b',
    messages=[
        {
            'role': 'user',
            'content': 'Explain what a primary button is in one sentence.'
        }
    ]
)

print(response['message']['content'])
