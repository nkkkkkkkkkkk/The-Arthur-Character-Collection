const {createApp} = Vue;
const { createVuetify } = Vuetify; 
const vuetify = createVuetify();

const App = {
setup() {
const collection = [
  {
  name : "Arthur Read",
  animal : "Aardvark",
  personality : "Kind and thoughtful",
  bio : "Arthur Read is a kind and thoughtful third-grade who enjoys reading, spending time with friends, and doing his best at school. He sometimes makes mistakes but he learns from his experiences. Arthur values honesty and friendship, and he often tries to do what is right, even when it is difficult.",
  image :"images/arthur.jpeg",
  },

  {
  name : "D.W.Read",
  animal : "Aardvark",
  personality : "Confident and stubborn",
  bio : "A spirited and outspoken younger sister who is curious about the world and unafraid to share her opinions. She dislikes being treated like a baby and wants to be taken seriously. Though she can be stubborn, D.W. deeply cares about her family and learns important lessons as she grows.",
  image :"images/dw.png",
  },


  {
  name : "Francine Frensky",
  animal : "Monkey",
  personality : "Assertive and outspoken",
  bio : "An energetic and confident student who loves sports and standing up for herself and others. She is competitive and outspoken, sometimes to a fault, but she values fairness and teamwork. Francine learns the importance of empathy and cooperation.",
  image : "images/francine.jpeg",
  },
  
  {
  name : "Muffy Crosswire",
  animal : "Monkey",
  personality : "Confident and dramatic",
  bio: " A fashionable and outspoken student who enjoys luxury and being the center of attention. Though she can be dramatic and opinionated, she is also loyal and generous to her friends. Muffy learns to appreciate different perspectives and value kindness over status.",
  image : "images/muffy.jpeg",
  },

  {
  name : "Buster Baxter",
  animal : "Rabbit",
  personality : "Curious and loyal",
  bio: "A fun-loving and imaginative student who enjoys jokes, food, and learning new things. He is curious about the world and loves asking big questions. Buster is a loyal friend who supports others and values kindness and friendship.",
  image : "images/buster.jpeg",
  },

  {
  name : "Binky Barnes",
  animal : "Bulldog",
  personality : "Intimidating and insecure",
  bio: "A strong and often misunderstood student who hides his insecurities behind a tough exterior. While he may seem intimidating, he is sensitive and cares deeply about his friends. Binky grows by learning to express his emotions and ask for help.",
  image : "images/binky.jpg",
  },

   {
  name : "Alan Powers (Brain)",
  animal : "Bear",
  personality : "Intelligent and analytical",
  bio: "A highly intelligent student who loves learning, solving problems, and sharing knowledge. He takes school seriously and values logic and structure. Brain works to balance his academic strengths with friendship and teamwork.",
  image : "images/alan.jpg",
  },


   {
  name : "Mr.Ratburn",
  animal : "Rat",
  personality : "Principled and demanding",
  bio: "A dedicated and structured third-grade teacher who believes strongly in responsibility and learning. He sets high expectations for his students and values fairness and effort. Though he can seem strict, Mr. Ratburn cares deeply about his students and wants them to succeed.",
  image : "images/ratburn.webp",
  },


]



  
 return {
   collection
}
}
}

createApp(App).use(vuetify).mount('#app');
