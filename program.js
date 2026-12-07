const dropzone = document.querySelectorAll(".scheme");
const content = document.querySelectorAll("#pin2");
let massive=[[0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
             [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
             [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
             [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
             [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
             [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
             [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
             [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
             [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
             [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]]
content.forEach((content) => {
    content.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData(
            "text/html",
            `<div class="pin2 menu_d size2" ><img src="pin20.png"></div>`);
        });
      });

function closeModal(){
    var modal = document.querySelector('.modal')
    pageYOffset = window.pageYOffset;
    modal.classList.add('opened');
    isModalOpen = true;
    var thisobject = this
    var closeButton = document.querySelector('.closed');
    alert("s")
}
(function(){
  var modal = document.querySelector('.modal');
  var closeButton = document.querySelector('.closed');
  var modalTriggers = document.querySelectorAll('.button');
  var close = document.querySelector(".close")

  var isModalOpen = false;
  var pageYOffset = 0;
var openModal = function() {
    pageYOffset = window.pageYOffset;
    modal.classList.add('opened');
    isModalOpen = true;
  }

  var closeModal = function() {
    modal.classList.remove('opened');
    isModalOpen = false;
  }
  modalTriggers.forEach(function(item) { 
    item.addEventListener('click', openModal);
  })

  closeButton.addEventListener('click', closeModal);
  close.addEventListener("click", closeModal)
})();
dropzone.forEach((dropzone) => {
        dropzone.addEventListener("dragover", (e) => {
          e.preventDefault();
        });
dropzone.addEventListener("drop", (e) => {
        const data = e.dataTransfer.getData("text/html");
        e.target.innerHTML += data; 
        details=document.querySelectorAll(".scheme")[0]
        for (let i=0; i<details.children.length; i++){
            if (!(details.children[i].classList.contains('empty')) && !(details.children[i].classList.contains('detail_for_scheme'))){
                details.children[i].classList.add("detail_for_scheme")
            }
        }
        rotated=document.querySelectorAll(".detail_for_scheme")
        for (let i=0; i<rotated.length; i++){
            rotated[i].oncontextmenu = function () {
                var width=Number(this.offsetWidth)
                var height=Number(this.offsetHeight)
                if (!(this.classList.contains("rotated"))){
                    this.classList.add("rotated")
                    this.style.width=`${height}px`
                    this.style.height=`${width}px`
                    if (this.classList.contains("pin2")){
                        this.children[0].src="pin21.png"
                    } else if (this.classList.contains("pin3")){
                        this.src="pin31.png"
                    }  else if(this.classList.contains("pin4")){
                        this.src="pin41.png"
                    } else if(this.classList.contains("pin5")){
                        this.src="pin51.png"
                    } else if(this.classList.contains("pin6")){
                        this.src="pin61.png"
                    } else if(this.classList.contains("battery")){
                        this.src="battery1.png"
                    } else if(this.classList.contains("lamp")){
                        this.src="lamp1.png"
                    } else if(this.classList.contains("open")){
                        this.src="key1.png"
                    } else if(this.classList.contains("closedkey")){
                        this.src="keyclose1.png"
                    } else if(this.classList.contains("gerkon")){
                        this.src="gerkon1.png"
                    } else if(this.classList.contains("magnet")){
                        this.src="magnet1.png"
                    } else if(this.classList.contains("motor")){
                        this.src="motor1.png"
                    }
                } else {
                    this.classList.remove("rotated")
                    this.style.width=`${height}px`
                    this.style.height=`${width}px`
                     if (this.classList.contains("pin2")){
                        this.children[0].src="pin20.png"
                    } else if (this.classList.contains("pin3")){
                        this.src="pin30.png"
                    }  else if(this.classList.contains("pin4")){
                        this.src="pin40.png"
                    } else if(this.classList.contains("pin5")){
                        this.src="pin50.png"
                    } else if(this.classList.contains("pin6")){
                        this.src="pin60.png"
                    } else if(this.classList.contains("battery")){
                        this.src="battery0.png"
                    } else if(this.classList.contains("lamp")){
                        this.src="lamp0.png"
                    } else if(this.classList.contains("open")){
                        this.src="key0.png"
                    } else if(this.classList.contains("closedkey")){
                        this.src="keyclose0.png"
                    } else if(this.classList.contains("gerkon")){
                        this.src="gerkon0.png"
                    } else if(this.classList.contains("magnet")){
                        this.src="magnet0.png"
                    } else if(this.classList.contains("motor")){
                        this.src="motor0.png"
                    }
                }
            }
            rotated[i].onclick =  function() {
                var modal = document.querySelector('.modal')
                pageYOffset = window.pageYOffset;
                modal.classList.add('opened');
                if (this.classList.contains("key")){
                    if (!(this.classList.contains("closedkey")) && !(this.classList.contains("rotated"))){
                        this.classList.add("closedkey")
                        this.classList.remove("open")
                        this.src="keyclose0.png"
                    } else if(!(this.classList.contains("open")) && !(this.classList.contains("rotated"))) {
                        this.classList.remove("closedkey")
                        this.classList.add("open")
                        this.src="key0.png"
                    } else if (!(this.classList.contains("closedkey")) && this.classList.contains("rotated")){
                        this.classList.add("closedkey")
                        this.classList.remove("open")
                        this.src="keyclose1.png"
                    } else {
                        this.classList.add("open")
                        this.classList.remove("closedkey")
                        this.src="key1.png"
                    }
                }
                isModalOpen = true;
                var thisobject = this
                var closeButton = document.querySelector('.closed');
                closeButton.onclick= function() {
                    var selectc=document.getElementById("column")
                    var selectr=document.getElementById("row")
                    var textc=Number(selectc.options[selectc.selectedIndex].text)
                    var textr=Number(selectr.options[selectr.selectedIndex].text)
                     if (thisobject.classList.contains("size2")){
                        chain=1
                    } else if (thisobject.classList.contains("size3")){
                        chain=2
                    } else if (thisobject.classList.contains("size4")){
                        chain=3
                    } else if (thisobject.classList.contains("size5")){
                        chain=4
                    } else if (thisobject.classList.contains("size6")){
                        chain=5
                    }
                    if (thisobject.classList.contains("rotated")){
                        if ((thisobject.classList.contains("size2") && textr>9)
                            || (thisobject.classList.contains("size3") && textr>8)
                            || (thisobject.classList.contains("size3") && textr>7)
                            || (thisobject.classList.contains("size4") && textr>6)
                            || (thisobject.classList.contains("size5") && textr>5)
                            || (thisobject.classList.contains("size6") && textr>4)){
                            alert("Деталь не может находится в данном диапозоне")
                        } else {
                            thisobject.style.position="absolute"
                            thisobject.style.left=`${500+(textc-1)*25}px`
                            thisobject.style.top=`${100+(textr-1)*25}px`
                            thisobject.style.margin="0px"
                            if (!(thisobject.classList.contains("magnet"))){
                            if (massive[textr-1][textc-1]==2 && massive[textr-1+chain][textc-1]==2){
                                massive[textr-1][textc-1]+=2
                                massive[textr-1+chain][textc-1]+=2
                            } else if(massive[textr-1][textc-1]==2 && !(massive[textr-1+chain][textc-1]==2)){
                                massive[textr-1][textc-1]+=2
                                massive[textr-1+chain][textc-1]=2
                            } else if(massive[textr-1+chain][textc-1]==2 && !(massive[textr-1][textc-1]==2)){
                                massive[textr-1+chain][textc-1]+=2
                                massive[textr-1][textc-1]=2
                            } else if(!(massive[textr-1][textc-1]==2) && !(massive[textr-1+chain][textc-1]==2)){
                                massive[textr-1][textc-1]=2
                                massive[textr-1+chain][textc-1]=2
                            }
                            for(i=0; i<chain-1; i++){
                                massive[textr+i][textc-1]=1
                            }
                        }
                            console.log(massive)
                        }
                    } else {
                        if((thisobject.classList.contains("size2") && textc>9)
                            || (thisobject.classList.contains("size3") && textc>8)
                            || (thisobject.classList.contains("size3") && textc>7)
                            || (thisobject.classList.contains("size4") && textc>6)
                            || (thisobject.classList.contains("size5") && textc>5)
                            || (thisobject.classList.contains("size6") && textc>4)){
                            alert("Деталь не может находится в данном диапозоне")
                        } else {
                            thisobject.style.position="absolute"
                            thisobject.style.left=`${500+(textc-1)*25}px`
                            thisobject.style.top=`${100+(textr-1)*25}px`
                            thisobject.style.margin="0px"
                            if (!(thisobject.classList.contains("magnet"))){
                            if(massive[textr-1][textc-1]==2 && !(massive[textr-1][textc-1+chain]==2)){
                                massive[textr-1][textc-1]+=2
                                massive[textr-1][textc-1+chain]=2
                            } else if(massive[textr-1][textc-1+chain]==2 && !(massive[textr-1][textc-1]==2)){
                                massive[textr-1][textc-1+chain]+=2
                                massive[textr-1][textc-1]=2
                            } else if(!(massive[textr-1][textc-1]==2) && !(massive[textr-1][textc-1+chain]==2)){
                                massive[textr-1][textc-1]=2
                                massive[textr-1][textc-1+chain]=2
                            } else if(massive[textr-1][textc-1]==2 && massive[textr-1][textc-1+chain]==2){
                                massive[textr-1][textc-1]+=2
                                massive[textr-1][textc-1+chain]+=2
                            }
                            for(i=0; i<chain-1; i++){
                                massive[textr-1][textc+i]=1
                            }
                        }
                            console.log(massive)
                        }
                    }

                    /**thisobject.style.position="absolute"
                    thisobject.style.left=`${500+(textc-1)*25}px`
                    thisobject.style.top=`${100+(textr-1)*25}px`
                    thisobject.style.margin="0px"**/
                }
            }
        }
        /**key = document.querySelectorAll(".key") 
        for (let i=0; i<key.length; i++){
            key[i].onclick = function () {
                if (!(this.classList.contains("closedkey")) && !(this.classList.contains("rotated"))){
                    this.classList.add("closedkey")
                    this.classList.remove("open")
                    this.src="keyclose0.png"
                } else if(!(this.classList.contains("open")) && !(this.classList.contains("rotated"))) {
                    this.classList.remove("closedkey")
                    this.classList.add("open")
                    this.src="key0.png"
                } else if (!(this.classList.contains("closedkey")) && this.classList.contains("rotated")){
                    this.classList.add("closedkey")
                    this.classList.remove("open")
                    this.src="keyclose1.png"
                } else {
                    this.classList.add("open")
                    this.classList.remove("closedkey")
                    this.src="key1.png"
                }
            }
        }**/
});
});
var reset = document.querySelector(".reset")
reset.onclick=function () {
    scheme=document.querySelector(".scheme")
    scheme.innerHTML='<div class="empty"><table class="matrix"><tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr</table></div>'
    for (i=0; i<10; i++){
        for(j=0; j<10; j++){
            massive[i][j]=0
        }
    }
    console.log(massive)
}
var start=document.querySelector(".start")
start.onclick=function(){
    counter2=0
    battery=false 
    key=false
    keyclosed=false
    gerkon=false
    gerkonover=false
    detail=document.querySelectorAll(".detail_for_scheme")
    for(i=0; i<detail.length; i++){
        if (detail[i].classList.contains("battery")){
            const {left, top}=detail[i].getBoundingClientRect()
            if((left>=500) && (top>=100)){
                battery=true
            }
        }
        if (detail[i].classList.contains("key")){
            const {left, top}=detail[i].getBoundingClientRect()
            if((left>=500) && (top>=100)){
                key=true
            }
        }
        if (detail[i].classList.contains("closedkey")){
            const {left, top}=detail[i].getBoundingClientRect()
            if((left>=500) && (top>=100)){
                keyclosed=true
            }
        }
        if (detail[i].classList.contains("gerkon")){
            const {left, top}=detail[i].getBoundingClientRect()
            leftg=left
            topg=top
            if((left>=500) && (top>=100)){
                gerkon=true
            }
        }
        if (detail[i].classList.contains("magnet")){
            const {left, top}=detail[i].getBoundingClientRect()
            ger=document.querySelector(".gerkon")
            if(gerkon){
                if((left>=500) && (top>=100) && (left==leftg) && (top==topg)){
                    gerkonover=true
                }
            }
        }
    }
    for(i=0; i<10; i++){
        for(j=0; j<10; j++){
            if(massive[i][j]==2){
                counter2+=1
            } 
        }
    }
    console.log(counter2, battery, key, keyclosed, gerkon, gerkonover)
    if(!(key) && !(gerkon)){
        if(counter2==0 && battery){
            alert("цепь работает")
            work=true
        } else {
            alert("цепь не работает")
            work=false
        }
    } else if(key && !(gerkon)){
        if(counter2==0 && battery && keyclosed){
            alert("цепь работает")
            work=true
        } else {
            alert("цепь не работает")
            work=false
        }
    } else if (!(key) && gerkon){
        if(counter2==0 && battery && gerkonover){
            alert("цепь работает")
            work=true
        } else {
            alert("цепь не работает")
            work=false
        }
    } else if(key && gerkon){
        if(counter2==0 && battery && gerkonover && keyclosed){
            alert("цепь работает")
            work=true
        } else {
            alert("цепь не работает")
            work=false
        }
    }
    if (work){
        for(i=0; i<detail.length; i++){
            if(detail[i].classList.contains("rotated")){
                if(detail[i].classList.contains("lamp")){
                    detail[i].src="lampactive1.png"
                }
                if(detail[i].classList.contains("motor")){
                    detail[i].src="motoractive1.png"
                }
            } else if(!(detail[i].classList.contains("rotated"))){
                if(detail[i].classList.contains("lamp")){
                    detail[i].src="lampactive0.png"
                }
                if(detail[i].classList.contains("motor")){
                    detail[i].src="motoractive0.png"
                }
            }
        }
    } else {
        for(i=0; i<detail.length; i++){
            if(detail[i].classList.contains("rotated")){
                if(detail[i].classList.contains("lamp")){
                    detail[i].src="lamp1.png"
                }
                if(detail[i].classList.contains("motor")){
                    detail[i].src="motor1.png"
                }
            } else if(!(detail[i].classList.contains("rotated"))){
                if(detail[i].classList.contains("lamp")){
                    detail[i].src="lamp0.png"
                }
                if(detail[i].classList.contains("motor")){
                    detail[i].src="motor0.png"
                }
            }
        }
    }
     
}
/**function scheme() {
    details=document.querySelectorAll(".scheme")[0]
    for (let i=0; i<details.length; i++){
        if (!(details.children[i].classList.contains('empty')) && !(details.children[i].classList.contains('detail_for_scheme'))){
                details.children[i].classList.add("detail_for_scheme")
        }
        alert(details.children[i].classList)
    }
}**/

/**var dragElement = document.querySelectorAll(".menu_d");
    // Инициализация перемещения элемента при нажатии на него
dragElement.addEventListener("mousedown", function(event) {
    event.preventDefault();
    dragging = true;
    offsetX = event.clientX - parseInt(window.getComputedStyle(dragElement).left);
    offsetY = event.clientY - parseInt(window.getComputedStyle(dragElement).top);
    });
    // Перемещение элемента при движении курсора
document.getElementById('target').addEventListener("mousemove", function(event) {
    event.preventDefault();
    if (dragging){
        dragElement.style.left = (event.clientX - offsetX) + "px";
        dragElement.style.top = (event.clientY - offsetY) + "px";
    }
});
    // Остановка перемещения элемента при отпускании кнопки мыши
document.getElementById('target').addEventListener("mouseup", function(event) {
    event.preventDefault();
    dragging = false;
});**/