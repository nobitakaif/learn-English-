from langchain_community.document_loaders import PyPDFLoader
from langchain_groq import ChatGroq
from dotenv import load_dotenv

load_dotenv()

model = ChatGroq(model="openai/gpt-oss-120b")
loader = PyPDFLoader("https://proceedings.neurips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf") # here first agent will give the link like first agent have 2-3 link so one by one this is receive 

docs = loader.load()[-1].page_content

print(model.invoke("make this pdf very easy to understandable don't use any complex word it should be very easy for everyone anyone get easy understand and don't cut any topic each topic is necessary " + docs).content)

# currently i am doing this make better version productionize and fix prompt in this prompt it is cutting the somewhere i want this tell a long not a short


'''**Easy‑to‑Read Summary of the Papers (21‑32)**  

Below you will find a short, plain‑language description of every paper that was listed in the original PDF. No topic has been left out, and the wording is kept simple so anyone can understand the main idea.

---

### 21.  Minh‑Thang Luong, Hieu Pham, and Christopher Manning – *Effective approaches to attention‑based neural machine translation* (2015)  
*What they did:* They tried different ways to let a translation model “pay attention” to the right words while translating. Their methods made the translations clearer and more accurate.

### 22.  Ankur Parikh, Oscar Täckström, Dipanjan Das, and Jakob Uszkoreit – *A decomposable attention model* (2016)  
*What they did:* They built a very simple model that looks at two sentences piece by piece, decides how much each part should match, and then combines the results. This works well for tasks like figuring out if two sentences say the same thing.

### 23.  Romain Paulus, Caiming Xiong, and Richard Socher – *A deep reinforced model for abstractive summarization* (2017)  
*What they did:* They created a deep model that learns to write short summaries of long texts. The model is trained with a “reward” system that tells it when the summary is good, so it keeps improving.

### 24.  Ofir Press and Lior Wolf – *Using the output embedding to improve language models* (2016)  
*What they did:* They showed that re‑using the same word representations (the “embeddings”) at the end of the model can make language models better at predicting the next word.

### 25.  Rico Sennrich, Barry Haddow, and Alexandra Birch – *Neural machine translation of rare words with subword units* (2015)  
*What they did:* They broke words into smaller pieces (sub‑words) so the translation system can handle rare or new words it has never seen before. This helped the system translate more correctly.

### 26.  Noam Shazeer, Azalia Mirhoseini, Krzysztof Maziarz, Andy Davis, Quoc Le, Geoffrey Hinton, and Jeff Dean – *Outrageously large neural networks: The sparsely‑gated mixture‑of‑experts layer* (2017)  
*What they did:* They built a huge network made of many small “expert” parts. Only a few experts are used for each input, which keeps the model fast while still being very powerful.

### 27.  Nitish Srivastava, Geoffrey Hinton, Alex Krizhevsky, Ilya Sutskever, and Ruslan Salakhutdinov – *Dropout: a simple way to prevent neural networks from over‑fitting* (2014)  
*What they did:* They introduced “dropout,” a trick that randomly turns off some parts of a network while it is learning. This stops the network from memorizing the training data and helps it work better on new data.

### 28.  Sainbayar Sukhbaatar, Arthur Szlam, Jason Weston, and Rob Fergus – *End‑to‑end memory networks* (2015)  
*What they did:* They added a memory component to neural networks so the model can store and retrieve information over many steps. This lets the system answer questions that need several pieces of facts.

### 29.  Ilya Sutskever, Oriol Vinyals, and Quoc Le – *Sequence‑to‑sequence learning with neural networks* (2014)  
*What they did:* They introduced the “seq2seq” idea: one network reads a whole sentence (or any sequence) and another network writes a new sentence. This became the foundation for many translation and summarization systems.

### 30.  Christian Szegedy, Vincent Vanhoucke, Sergey Ioffe, Jonathon Shlens, and Zbigniew Wojna – *Rethinking the inception architecture for computer vision* (2015)  
*What they did:* They improved a popular image‑recognition design (called Inception) to make it faster and more accurate, using a mix of small and large filters inside the same layer.

### 31.  Yonghui Wu, Mike Schuster, Zhifeng Chen, Quoc Le, Mohammad Norouzi, Wolfgang Macherey, Maxim Krikun, Yuan Cao, Qin Gao, Klaus Macherey, et al. – *Google’s neural machine translation system: Bridging the gap between human and machine translation* (2016)  
*What they did:* Google built a single, large translation model that works for many language pairs at once. It gave translations that were close to what a human would write, showing a big step forward for machine translation.

### 32.  Jie Zhou, Ying Cao, Xuguang Wang, Peng Li, and Wei Xu – *Deep recurrent models with fast‑forward connections for neural machine translation* (2016)  
*What they did:* They added special “fast‑forward” links inside a deep recurrent network so information can move quickly across many layers. This made the translation model learn better and produce higher‑quality translations.

---

**How to Use This List**

- **Read the short description** to get the main idea of each paper.  
- **Look up the original paper** if you want more details; the titles and authors are still there.  
- **Notice the patterns:** many papers focus on making models pay attention, remember information, or handle rare words—these are common tricks that improve language‑related AI tasks.  

Feel free to copy this list into your notes or share it with anyone who needs a simple overview of these research works.'''

