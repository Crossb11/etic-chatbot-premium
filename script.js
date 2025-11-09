const OPENAI_API_KEY = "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";

async function sendMessage(){
  const input = document.getElementById('userInput');
  const text = input.value.trim();
  if(!text) return;
  addMessage(text,'user');
  input.value='';
  const reply = await askGPT(text);
  addMessage(reply,'bot');
}

function addMessage(msg,type){
  const box=document.getElementById('chat');
  const div=document.createElement('div');
  div.className='message '+type;
  div.innerText=msg;
  box.appendChild(div);
  box.scrollTop=box.scrollHeight;
}

async function askGPT(prompt){
  const res = await fetch("https://api.openai.com/v1/chat/completions",{
    method:"POST",
    headers:{
      "Content-Type":"application/json",
      "Authorization":"Bearer "+OPENAI_API_KEY
    },
    body:JSON.stringify({
      model:"gpt-4.1-mini",
      messages:[
        {role:"system",content:"Tu es ETIC Advisor, expert en diagnostics immobiliers."},
        {role:"user",content:prompt}
      ]
    })
  });
  const data = await res.json();
  return data.choices?.[0]?.message?.content || "Erreur API.";
}