const openModalButton = document.querySelector('.save-button');
const saveDialog = document.querySelector('#save-dialog');

if (openModalButton && saveDialog) {
  openModalButton.addEventListener('click', () => {
    saveDialog.showModal();
  });
}