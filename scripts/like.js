const likeHeartArray = document.querySelectorAll('.like-icon');
const likeButtonArray = document.querySelectorAll('.card__like-button');
const iconButtonArray = document.querySelectorAll('.card__icon-button');

iconButtonArray.forEach((iconButton, index) => {
  const heart = likeHeartArray[index];
  const likeButton = likeButtonArray[index];
  const buttonText = likeButton.querySelector('.button__text');
  let labelTimeout;

  function toggleIsLiked() {
    const isLiked = heart.classList.toggle('is-liked');
    iconButton.setAttribute('aria-pressed', String(isLiked));

    clearTimeout(labelTimeout);
    labelTimeout = setTimeout(() => {
      buttonText.textContent = isLiked ? 'Unlike' : 'Like';
    }, 500);
  }

  iconButton.addEventListener('click', toggleIsLiked);
  likeButton.addEventListener('click', toggleIsLiked);
});
