const loading=document.querySelector('#loading');

window.addEventListener('load',()=>{
  loading.classList.add('loaded');
});

const btn=document.querySelector('#btn');

btn.addEventListener('click',()=>{
  document.body.classList.toggle('dark-theme');

  // もしボタンのテキストが「ダークモードにする」になっているなら
  if(btn.textContent==='ダークモードにする'){
    // クリックされたときに「ライトモードにする」に変更
    btn.textContent='ライトモードにする';

    // そうでないなら（「ライトモードにする」と表示されているなら）
  }else{
    // クリックされたときに「ダークモードにする」に戻す
    btn.textContent='ダークモードにする';
  }
});