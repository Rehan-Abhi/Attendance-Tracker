let subjects = JSON.parse(localStorage.getItem("savedSubjects")) || []

const submit_button = document.getElementById("submit-button")
const input = document.querySelector("input")
const cards = document.getElementById("card-container")

function saveAndRender() {
    localStorage.setItem("savedSubjects", JSON.stringify(subjects))
    renderSubjects()
}

renderSubjects()


submit_button.addEventListener("click" , function(){
    let subject_name = input.value.trim()
    if(subject_name === "") return
    subjects.push({name: subject_name, total : 0, attended : 0})
    input.value= ""
    saveAndRender()
})
cards.addEventListener("click",function(event){
    const index = event.target.getAttribute("data-index")

    if(index===null){return};

    if(event.target.classList.contains("present-btn")){
        subjects[index].attended++
        subjects[index].total++
        saveAndRender()
    }

    if(event.target.classList.contains("absent-btn")){
        subjects[index].total++
        saveAndRender()
    }

    if(event.target.classList.contains("delete-btn")){
        subjects.splice(index,1)
        saveAndRender()
    }
})


function renderSubjects(){
    cards.innerHTML = ""
    let subjectString = ""

    subjects.forEach(function(item,index,arr){
        subjectString += `<div class="bg-white rounded-xl shadow-md p-5 border border-gray-100 flex flex-col justify-between">
            <div>
                <!-- Subject Header -->
                <div class="flex justify-between items-start mb-3 relative">
                    <h3 class="font-bold text-lg text-gray-800 pr-8">${item.name}</h3>
                    
                    <div class="flex items-center gap-2 absolute top-0 right-0">
                        <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700">Safe</span>
                        
                        <!-- Mobile-Friendly Delete Button -->
                        <button 
                            class="delete-btn text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-full w-9 h-9 flex items-center justify-center transition-colors -mr-3 -mt-2"
                            aria-label="Delete ${item.name}"
                            data-index="${index}"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>

                <!-- Attendance Stats -->
                <div class="text-sm text-gray-500 mb-4 flex justify-between">
                    <span>Attended: <strong class="text-gray-700">${item.attended}</strong> / <strong class="text-gray-700">${item.total}</strong></span>
                    <span class="font-bold text-gray-800">${item.total === 0 ? '0.0%' : ((item.attended / item.total) * 100).toFixed(1) + '%'}</span>
                </div>

                <!-- Progress Bar -->
                <div class="w-full bg-gray-200 rounded-full h-2.5 mb-5 overflow-hidden">
                    <div class="bg-emerald-500 h-2.5 rounded-full" style="width: 0%"></div>
                </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex gap-2">
                <button  class=" present-btn flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium py-2 px-3 rounded-lg transition-colors"
                data-index="${index}">
                    Present
                </button>
                <button  class="absent-btn flex-1 bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium py-2 px-3 rounded-lg transition-colors" data-index="${index}">
                    Absent
                </button>
            </div>
        </div>`

    })

    cards.innerHTML = subjectString
    
}




