var readMoreExpand;

window.onload = function () {
    readMoreExpand = false;
    updateJots();
    if (navigator.storage && navigator.storage.persist) {
        navigator.storage.persist().then(function (persistent) {
            if (persistent) {
                console.log("Storage will not be cleared except by explicit user action");
            }
            else {
                console.log("Storage may be cleared by the UA under storage pressure.");
            }
        });
    }
};

function updateJots() {
    var jotZone, i;
    jotZone = document.getElementById('jotZone')
    for (i = 0; i < localStorage.length; i++) {
        var timestamp = parseInt(localStorage.key(i)),
        date = new Date(timestamp),
        jot = localStorage.getItem(localStorage.key(i)),
        dateOptions = { year: 'numeric', month: 'long', day: 'numeric' },
        dateComponent = '<h2 class="dateSans">' + date.toLocaleDateString('en-US', dateOptions) + '</h2>',
        editButtonComponent = '<button class="action-button" id='+i+' onclick="editJot(this.id)">Edit</button> ',
        downloadButtonComponent = '<button class="action-button" id='+i+' onclick="downloadJot(this.id)">Download</button> ',
        deleteButtonComponent = '<button class="action-button" id='+i+' onclick="deleteJot(this.id)">Delete</button> ',
        readMoreButtonComponent = '<button id='+i+' class="action-button" onclick="toggleExpand(this.id)">View</button>';
        if(jot.length <= 140) {
            jotZone.innerHTML += '<div id="jot" class="jot card content" style="text-align:left;">' + '<span class="center">' + dateComponent + '<center>' 
            + editButtonComponent + downloadButtonComponent + deleteButtonComponent + '</center></span>' + jot + '</div>';
        }
        if(jot.length > 140) {
            jotZone.innerHTML += '<div id="jot" class="jot card content" style="text-align:left;">' + '<span class="center">' + dateComponent + '<center>' 
            + readMoreButtonComponent + editButtonComponent + downloadButtonComponent + deleteButtonComponent + '</center></span>' + readMore(jot, readMoreExpand) 
            + '</div>';
        }
    }

    if (localStorage.length === 0) {
        document.getElementById('search').style.display = "none";
    }
    if (localStorage.length > 0) {
        document.getElementById('noJotsZone').style.display = "none";
    }
}

function search() {
    var input, filter, jot, i;
    input = document.getElementById("search");
    filter = input.value.toUpperCase();
    jots = document.getElementsByClassName("card");
    dates= document.getElementsByClassName("dateSans");
    actionButtons = document.getElementsByClassName("action-button")
    for (i = 0; i < jots.length; i++) {
        jot = jots[i];
        date = dates[i];
        actionButton = actionButtons[i];
        if (jot.innerHTML.toString().toUpperCase().includes(filter)) {
            jot.style.display = "";
            date.style.display = "";
            actionButton.style.display = "";
            document.getElementById('noResultsFound').style.display = "none";
        } else {
            jot.style.display = "none";
            date.style.display = "none";
            actionButton.style.display = "none";
            document.getElementById('noResultsFound').style.display = "";
        }
    }
}

function deleteAll() {
    localStorage.clear();
    location.reload();
}

function editJot(id) {
    console.log(id);
    var jot = localStorage.getItem(localStorage.key(id));
    console.log(jot);
    location.assign("Jot.html"+"?"+localStorage.key(id));
}

function downloadJot(id) {
    var jot = localStorage.getItem(localStorage.key(id)),
    dl = document.createElement('a'),
    promptInput = prompt("What is the name of your Jot?"),
    filename;
    if(promptInput !== null) {
      promptInput === "" ? filename = "Untitled" + ".html" : filename = promptInput + ".html";
      dl.setAttribute('href', 'data:text/html;charset=utf-8,' + encodeURIComponent(jot));
      dl.setAttribute('download', filename);
      dl.setAttribute('visibility', 'hidden');
      dl.setAttribute('display', 'none');
      document.body.appendChild(dl);
      dl.click();
    }
  }

function deleteJot(id) {
    console.log(id);
    localStorage.removeItem(localStorage.key(id));
    location.reload();
}

function readMore(jot, readMoreExpand) {
    if(!readMoreExpand) {
        jotPreview = jot.slice(0,280);
        return jotPreview;
    }
    else {
        return jot;
    }
}

function toggleExpand(i) {
    var editButtonComponent = '<button class="action-button" id='+i+' onclick="editJot(this.id)">Edit</button> ',
    downloadButtonComponent = '<button class="action-button" id='+i+' onclick="downloadJot(this.id)">Download</button> ',
    deleteButtonComponent = '<button class="action-button" id='+i+' onclick="deleteJot(this.id)">Delete</button> ',
    readMoreButtonComponent = '<button id='+i+' class="action-button" onclick="toggleExpand(this.id)">View</button>',
    readLessButtonComponent = '<button id='+i+' class="action-button" onclick="toggleExpand(this.id)">Read Less</button>',
    timestamp = parseInt(localStorage.key(i)),
    date = new Date(timestamp),
    dateOptions = { year: 'numeric', month: 'long', day: 'numeric' },
    dateComponent = '<h2 class="dateSans">' + date.toLocaleDateString('en-US', dateOptions) + '</h2>',
    jot = localStorage.getItem(localStorage.key(i)),
    jots = document.getElementsByClassName("card");

    readMoreExpand = !readMoreExpand;

    if(readMoreExpand) {
        jots[i].style.height = "fit-content";
        jots[i].innerHTML = '<center>' + dateComponent + editButtonComponent + downloadButtonComponent + deleteButtonComponent + readLessButtonComponent + '</center>' +
        readMore(jot, readMoreExpand) + '</div>';
    }
    if(!readMoreExpand) {
        jots[i].style.height = "10rem";
        jots[i].innerHTML = '<center>' + dateComponent + readMoreButtonComponent + editButtonComponent + downloadButtonComponent + deleteButtonComponent + '</center>' +
        readMore(jot, readMoreExpand) + '</div>';
    }
}