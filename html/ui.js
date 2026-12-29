var logo = document.getElementById("logo-container");
var serverName = document.getElementById("name-container");
var link = document.getElementById("link-container");
var logoImage = document.getElementById("logo");
var nameText = document.getElementById("name");
var linkText = document.getElementById("link");
var currentItem = 'none';

window.addEventListener('message', (event) => {
  if (event.data.type === 'config') {
    nameText.innerHTML = event.data.nametext;
    linkText.innerHTML = event.data.linktext;

    serverName.style.color = event.data.nameColor;
    link.style.color = event.data.linkColor;

    logoImage.style.width = event.data.logoSize + "px";
    logoImage.style.height = event.data.logoSize + "px";
    logoImage.style.backgroundImage = 'url("' + event.data.logoLink + '")';
  }
  else if (event.data.type === 'show' && event.data.item !== currentItem) {
    currentItem = event.data.item;

    logo.style.opacity = 0;
    serverName.style.opacity = 0;
    link.style.opacity = 0;

    setTimeout(() => {
      if (event.data.item === 'logo') {
        logo.style.opacity = event.data.opacity / 100;
      } else if (event.data.item === 'name') {
        serverName.style.opacity = event.data.opacity / 100;
      } else if (event.data.item === 'link') {
        link.style.opacity = event.data.opacity / 100;
      }
    }, 1000);
  }
});