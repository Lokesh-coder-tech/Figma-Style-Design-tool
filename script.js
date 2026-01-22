const canvas = document.querySelector(".canvas");
const btn = document.querySelector('.rectBtn');
const textBtn = document.querySelector(".textBtn")

 let selectedRect = null;
  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;
  let isResizing = false;
  let startX, startY;
  let startWidth, startHeight;
  let isRotating = false;
  let startAngle = 0;
  let centerX = 0;
  let centerY = 0;

  function selectElement(el) {
  document.querySelectorAll(".selected").forEach(e =>
    e.classList.remove("selected")
  );
    selectedRect = el;
  el.classList.add("selected");
}

  btn.addEventListener('click', () => {
  const rect = document.createElement("div");
  const handle = document.createElement("div");
  const rotateHandle = document.createElement("div");
  rect.style.width = " 150px"
  rect.style.height = "150px"
  rect.style.backgroundColor = "rgba(156, 156, 156, 0.37)"
  rect.style.position = "absolute"
  canvas.appendChild(rect)

  handle.className = "resize-handle"
  rect.appendChild(handle)

  rotateHandle.className = "rotate-handle";
  rect.appendChild(rotateHandle);

  rect.resizeHandle = handle;
  rect.reRotate = rotateHandle;

  rect.addEventListener("click", (e) => {
   e.stopPropagation();

  if(selectedRect){
    selectedRect.style.outline = "none";
    selectedRect.resizeHandle.style.display = "none";
    selectedRect.reRotate.style.display = "none";
  }

  selectedRect = rect;
  rect.style.outline = "2px solid blue"
  rect.resizeHandle.style.display = "block";
  rect.reRotate.style.display = "block";
  });

  rect.addEventListener("mousedown", (e) => {
    if(rect != selectedRect) return;

    isDragging = true;
    offsetX = e.clientX - rect.offsetLeft;
    offsetY = e.clientY - rect.offsetTop;

  })

  handle.addEventListener("mousedown", (e) => {
    e.stopPropagation();

    isResizing = true;
    
    startX = e.clientX;
    startY = e.clientY;

    startWidth = rect.offsetWidth;
    startHeight = rect.offsetHeight;
  })

  rotateHandle.addEventListener("mousedown", (e) => {
    e.stopPropagation();
    isRotating = true;

    const rectBox = rect.getBoundingClientRect();
    centerX = rectBox.left + rectBox.width / 2;
    centerY = rectBox.top + rectBox.height / 2;
   
    startAngle = Math.atan2(
      e.clientY - centerY,
      e.clientX - centerX
    );
  });

})

textBtn.addEventListener("click", () => {
  const text = document.createElement("div");
  text.className = "text-box";
  text.contentEditable = false;
  text.innerText = "Type here";
  text.style.left = "120px";
  text.style.top = "120px";

  canvas.appendChild(text);


  text.addEventListener("dblclick", (e) => {
  e.stopPropagation();
  text.contentEditable = true;
  text.focus();
  // text.style.border = "1px solid blue";
  });

  text.addEventListener("mousedown", (e) => {
    e.stopPropagation();

     text.contentEditable = false;
     selectElement(text);


    isDragging = true;
    selectedRect = text;
    offsetX = e.clientX - text.offsetLeft;
    offsetY = e.clientY - text.offsetTop;
  });
});



canvas.addEventListener("click", () => {
    if(selectedRect){
        selectedRect.style.outline = "none";
        selectedRect.resizeHandle.style.display = "none";
        selectedRect.reRotate.style.display = "none";
        selectedRect = null;
    }
})

document.addEventListener("mousemove", (e) => {
  if(!isDragging || !selectedRect) return;

  selectedRect.style.left = e.clientX - offsetX + "px";
  selectedRect.style.top = e.clientY - offsetY + "px";

  const canvasRect = canvas.getBoundingClientRect();

  let newLeft = e.clientX - canvasRect.left - offsetX;
  let newTop = e.clientY - canvasRect.top - offsetY;

  newLeft = Math.max(0, newLeft);
  newTop = Math.max(0, newTop);

  const maxLeft = canvas.clientWidth - selectedRect.offsetWidth
  const maxTop = canvas.clientHeight - selectedRect.offsetHeight

  newLeft = Math.min(newLeft, maxLeft)
  newTop = Math.min(newTop, maxTop)

  selectedRect.style.left = newLeft + "px";
  selectedRect.style.top = newTop + "px";
});

document.addEventListener("mouseup", () => {
  isDragging = false;
})

canvas.addEventListener("click", () => {
  document.querySelectorAll(".selected").forEach(e =>
    e.classList.remove("selected")
  );
   if (selectedRect && selectedRect.contentEditable) {
    selectedRect.contentEditable = false;
   }
  selectedRect = null;
});

document.addEventListener("mousemove", (e) => {
  if(!isResizing || !selectedRect) return;

  const canvasRect = canvas.getBoundingClientRect();

  const newWidth = startWidth + (e.clientX - startX);
  const newHeight = startHeight + (e.clientY - startY );

  if(newWidth > 40) selectedRect.style.width = newWidth + "px";
  if(newHeight > 40) selectedRect.style.height  = newHeight + "px";


  newWidth = Math.max(40, newWidth);
  newHeight = Math.max(40, newHeight);

  const maxWidth = canvas.clientWidth - selectedRect.offsetLeft;
  const maxHeight = canvas.clientHeight - selectedRect.offsetTop

  newWidth = Math.min(newWidth, maxWidth);
  newHeight = Math.min(newHeight, maxHeight);

  selectedRect.style.width = newWidth + "px";
  selectedRect.style.Height = newHeight + "px";
});

document.addEventListener("mouseup" , () => {
  isResizing = false;
});

document.addEventListener("mousemove", (e) => {
  if(!isRotating || !selectedRect) return;

  const angle = Math.atan2(
    e.clientY - centerY,
    e.clientX - centerX
  );

  const deg = (angle - startAngle) * (180 / Math.PI);
  selectedRect.style.transform = `rotate(${deg}deg)`;
})

document.addEventListener("mouseup", () => {
   isRotating = false;
})

document.addEventListener("keydown" , (e) => {
  if(!selectedRect) return;

  const step = 5;

  switch(e.key) {
    case "ArrowUp" :
      selectedRect.style.top = 
       selectedRect.offsetTop - step + "px";
      break;
    
    case "ArrowDown" :
       selectedRect.style.top = 
       selectedRect.offsetTop + step + "px";
      break;

    case "ArrowLeft" :
       selectedRect.style.left = 
       selectedRect.offsetLeft - step + "px";
      break;

    case "ArrowRight" :
       selectedRect.style.left = 
       selectedRect.offsetLeft + step + "px";
      break;

    case "Delete" :
       selectedRect.remove();
       selectedRect = null;
      break;

  }

})





