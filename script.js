
    let score = JSON.parse(localStorage.getItem('score')) || { win: 0, loss: 0, tie: 0 };
    const d = document.querySelector('.game-container');

    document.querySelector('#win').innerText = `Win : ${score.win}`;
    document.querySelector('#loss').innerText = `Loss : ${score.loss}`;
    document.querySelector('#tie').innerText = `Tie : ${score.tie}`;

    function randomNum() {
      return Math.floor(Math.random() * 3) + 1;
    }

    function play(computer, user) {
      let str;
      d.classList.remove('win-border', 'loss-border');

      if (computer === 1) str = 'Stone';
      else if (computer === 2) str = 'Paper';
      else str = 'Scissor';

      document.querySelector('#computer-choice').innerText = `Computer chose ${str}`;

      if (computer === user) {
        document.querySelector('#result').innerText = `It's a Tie`;
        score.tie++;
      } else if (
        (computer === 1 && user === 2) ||
        (computer === 2 && user === 3) ||
        (computer === 3 && user === 1)
      ) {
        d.classList.add('win-border');
        document.querySelector('#result').innerText = 'You Win';
        score.win++;
      } else {
        d.classList.add('loss-border');
        document.querySelector('#result').innerText = 'You Lose';
        score.loss++;
      }

      document.querySelector('#win').innerText = `Win : ${score.win}`;
      document.querySelector('#loss').innerText = `Loss : ${score.loss}`;
      document.querySelector('#tie').innerText = `Tie : ${score.tie}`;

      localStorage.setItem('score', JSON.stringify(score));
    }
