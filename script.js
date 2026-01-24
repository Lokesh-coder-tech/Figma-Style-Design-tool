const canvas = document.querySelector (".canvas");
const btn = document.querySelector('.rectBtn');
const layersPanel = document.querySelector(".layers-list");
const textBtn = document.querySelector(".textBtn")
const xInput = document.querySelector("#x");
const yInput = document.querySelector("#y");
const wInput = document.querySelector("#width");
const hInput = document.querySelector("#height");
const fontSizeInput = document.querySelector("#fontSize");
const colorInput = document.querySelector("#color");

  let elements = []; 
  let elementId = 0;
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
  selectedRect = el;

  xInput.value = el.offsetLeft;
  yInput.value = el.offsetTop;
  wInput.value = el.offsetWidth;
  hInput.value = el.offsetHeight;

  if (el.dataset.type === "text") {
    fontSizeInput.value = parseInt(getComputedStyle(el).fontSize);
  }
}

function selectElement(el) {
  if (selectedRect === el) return;
  if (selectedRect) {
    selectedRect.style.outline = "none";
    selectedRect.resizeHandle.style.display = "none";
  }

  selectedRect = el;
  el.style.outline = "2px solid blue";
  el.resizeHandle.style.display = "block";
}

function updateLayers() {
  layersPanel.innerHTML = "";

  [...elements].reverse().forEach(el => {
    const item = document.createElement("div");
    item.className = "layer-item";
    item.textContent = `${el.dataset.type} ${el.dataset.id}`;

    item.onclick = () => selectElement(el);

    layersPanel.appendChild(item);
  });
}
function registerElement(el, type) {
  el.dataset.id = elementId++;
  el.dataset.type = type;

  elements.push(el);
  updateLayers();
}

function updateProperties(el) {
  xInput.value = el.offsetLeft;
  yInput.value = el.offsetTop;
  wInput.value = el.offsetWidth;
  hInput.value = el.offsetHeight;

  if (el.dataset.type === "Text") {
    fontSizeInput.value = parseInt(getComputedStyle(el).fontSize);
    colorInput.value = rgbToHex(getComputedStyle(el).color);
  }
}
function selectElement(el) {
  document.querySelectorAll(".selected").forEach(e =>
    e.classList.remove("selected")
  );

  selectedRect = el;
  el.classList.add("selected");

  updateProperties(el);
}
function rgbToHex(rgb) {
  const [r, g, b] = rgb.match(/\d+/g);
  return "#" + [r, g, b].map(x =>
    parseInt(x).toString(16).padStart(2, "0")
  ).join("");
}

document.querySelector('.deleteBtn').addEventListener('click', () => {
  if (! selectedRect) return;

  const layerId = selectedRect.dataset.layerId;
  selectedRect.remove();

  document.querySelector(`[data-layer="${layerId}"]`)?.remove();

  selectedRect = null;
});




btn.addEventListener('click', () => {
  const rect = document.createElement("div");
  const handle = document.createElement("div");
  const rotateHandle = document.createElement("div");
  rect.style.width = " 150px"
  rect.style.height = "150px"
  rect.classList.add("canvas-item");
  rect.style.backgroundColor = "rgba(156, 156, 156, 0.37)"
  rect.style.position = "absolute"
  canvas.appendChild(rect)
  registerElement(rect, "Rectangle");

  handle.className = "resize-handle"
  rect.appendChild(handle)

  rotateHandle.className = "rotate-handle";
  rect.appendChild(rotateHandle);

  rect.resizeHandle = handle;
  rect.reRotate = rotateHandle;

  rect.addEventListener("click", (e) => {
   e.stopPropagation();
   selectElement(rect);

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
  const textHandle = document.createElement("div");
  text.className = "text-box";
  text.classList.add("canvas-item");
  text.contentEditable = false;
  text.innerText = "Type here";
  text.style.left = "120px";
  text.style.top = "120px";

  canvas.appendChild(text);
  registerElement(text, "Text");

  textHandle.className = "resize-textHandle";
  text.appendChild(textHandle);

  text.resizeHandle = textHandle;

  text.addEventListener("click", (e) => {
  e.stopPropagation();
  selectElement(text);
  text.contentEditable = true;
  text.focus();
  text.innerText.trim() === "Type here" ? text.innerText = "" : null;

   if(selectedRect){
    selectedRect.style.outline = "none";
    selectedRect.resizeHandle.style.display = "none";
  }

   selectedRect = text;
   text.style.outline = "2px solid blue"
   text.resizeHandle.style.display = "block";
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
    textHandle.addEventListener("mousedown", (e) => {
    e.stopPropagation();

    isResizing = true;
    
    startX = e.clientX;
    startY = e.clientY;

    startWidth = text.offsetWidth;
    startHeight = text.offsetHeight;
  })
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

xInput.oninput = () => {
  if (!selectedRect) return;
  selectedRect.style.left = xInput.value + "px";
};

yInput.oninput = () => {
  if (!selectedRect) return;
  selectedRect.style.top = yInput.value + "px";
};

wInput.oninput = () => {
  if (!selectedRect) return;
  selectedRect.style.width = wInput.value + "px";
};

hInput.oninput = () => {
  if (!selectedRect) return;
  selectedRect.style.height = hInput.value + "px";
};

fontSizeInput.oninput = () => {
  if (!selectedRect) return;
  if (selectedRect.dataset.type === "text") {
    selectedRect.style.fontSize = fontSizeInput.value + "px";
  }
   console.log(selectedRect.tagName);
};

colorInput.oninput = () => {
  if (!selectedRect) return;
  selectedRect.style.backgroundColor = colorInput.value;
};

document.getElementById("jsonBtn").addEventListener("click", exportDocument);

function exportDocument() {
  const elements = [];

  document.querySelectorAll(".canvas-item").forEach(el => {
    elements.push({
      type: el.dataset.type,
      x: el.offsetLeft,
      y: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
      text: el.innerText || "",
      color: el.style.backgroundColor || el.style.color || ""
    });
  });

  const dataStr = JSON.stringify(elements, null, 2);
  const blob = new Blob([dataStr], { type: "application/json" });

  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "minifigma-design.json";
  link.click();
}

document.getElementById("pdfBtn").addEventListener("click", saveAsPDF);

function saveAsPDF() {
  const canvasArea = document.querySelector(".canvas"); 

  html2canvas(canvasArea, {
    scale: 2,       
    useCORS: true
  }).then(canvas => {
    const imgData = canvas.toDataURL("image/png");

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "px",
      format: [canvas.width, canvas.height]
    });

    pdf.addImage(
      imgData,
      "PNG",
      0,
      0,
      canvas.width,
      canvas.height
    );

    pdf.save("minifigma-document.pdf");
  });
}





