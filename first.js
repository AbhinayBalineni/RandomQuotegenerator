const quotes = [
  "Chant Hare Krishna and be happy.",
  "Religion means to know God and to love Him.",
  "Our only business is to love God, not to ask God for our necessities.",
  "Beginning of all knowledge comes from humility.",
  "Books are the basis, preaching is the essence, utility is the principle, and purity is the force.",
  "We are not these bodies; we are spirit souls, part and parcel of Krishna.",
  "The highest perfection of life is to remember Krishna at the time of death.",
  "If your consciousness is absorbed in Krishna, you are always a sanyasi.",
  "By offering everything to Krishna, nobody is loser. They are gainer, the best gainer.",
  "One should become sannyasi by action, not by dress.",
  "There is no difference between chanting for Krishna consciousness and working for Krishna consciousness.",
  "Religion without philosophy is sentiment, or sometimes fanaticism, while philosophy without religion is mental speculation.",
  "Spiritual life means voluntarily accepting some austerity for the sake of God realization.",
  "A devotee is never disturbed by any condition of the material world.",
  "When you desire to gratify your senses, that is material life. And when you desire to serve God, that is spiritual life.",
  "The process of linking oneself with the Supreme is called yoga.",
  "Krishna does not accept any food of this material world. He accepts only the devotion.",
  "Initiation marks a beginning, not immediate perfection.",
  "The highest perfection of human life is to attain pure love of God.",
  "If you want to know me, read my books."
];

const button = document.querySelector('button');

const q = document.getElementById('quote');

button.addEventListener('click',()=>{
    const index = (Math.floor(Math.random()*20));
    q.textContent = quotes[index];
})