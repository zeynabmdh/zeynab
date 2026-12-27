// شنبه = index 0
var TODAY_INDEX = 0;

var habits = [
    {
        id: 1,
        title: "درس خواندن",
        // روزهای زوج (شنبه، دوشنبه، چهارشنبه)
        checks: [true, false, true, false, true, false, false]
    },
    {
        id: 2,
        title: "مطالعه کتاب",
        // هر شب (تمام روزها)
        checks: [true, true, true, true, true, true, true]
    },
    {
        id: 3,
        title: "دیدن فیلم",
        // پنجشنبه و جمعه
        checks: [false, false, false, false, false, true, true]
    },
    {
        id: 4,
        title: "کار",
        // شنبه تا چهارشنبه
        checks: [true, true, true, true, true, false, false]
    }
];

var habitForm = document.getElementById("addHabitForm");
var habitInput = document.getElementById("habitTitleInput");
var habitsContainer = document.getElementById("habitsList");
var emptyBox = document.getElementById("emptyState");
var totalProgressText = document.getElementById("totalProgress");
var todayDoneText = document.getElementById("todayDone");
var bestStreakText = document.getElementById("bestStreak");
var resetBtn = document.getElementById("resetChecksBtn");

var daySymbols = ["ش", "ی", "د", "س", "چ", "پ", "ج"];

function calculateStats() {
    if (habits.length === 0) {
        totalProgressText.textContent = "۰٪";
        todayDoneText.textContent = "۰ از ۰";
        bestStreakText.textContent = "۰ روز";
        return;
    }

    var totalSlots = habits.length * 7;
    var totalChecked = 0;
    var todayChecked = 0;

    for (var i = 0; i < habits.length; i = i + 1) {
        if (habits[i].checks[TODAY_INDEX]) {
            todayChecked = todayChecked + 1;
        }
        for (var j = 0; j < 7; j = j + 1) {
            if (habits[i].checks[j]) {
                totalChecked = totalChecked + 1;
            }
        }
    }

    var percent = Math.round((totalChecked / totalSlots) * 100);
    totalProgressText.textContent = percent + "٪";
    todayDoneText.textContent = todayChecked + " از " + habits.length;

    var maxStreak = 0;
    for (var k = 0; k < habits.length; k = k + 1) {
        var currentStreak = 0;
        for (var d = 0; d < 7; d = d + 1) {
            if (habits[k].checks[d]) {
                currentStreak = currentStreak + 1;
                if (currentStreak > maxStreak) {
                    maxStreak = currentStreak;
                }
            } else {
                currentStreak = 0;
            }
        }
    }
    bestStreakText.textContent = maxStreak + " روز";
}

function renderHabits() {
    habitsContainer.innerHTML = "";

    if (habits.length === 0) {
        emptyBox.classList.remove("hidden");
    } else {
        emptyBox.classList.add("hidden");
    }

    for (var i = 0; i < habits.length; i = i + 1) {
        var habit = habits[i];

        var card = document.createElement("div");
        card.className = "habit-card";

        var titleSpan = document.createElement("span");
        titleSpan.className = "habit-name";
        titleSpan.textContent = habit.title;
        card.appendChild(titleSpan);

        var daysContainer = document.createElement("div");
        daysContainer.className = "days-row";

        for (var dayIdx = 0; dayIdx < 7; dayIdx = dayIdx + 1) {
            var dayButton = document.createElement("button");
            dayButton.type = "button";
            dayButton.className = "day-btn";
            if (habit.checks[dayIdx]) {
                dayButton.classList.add("active");
            }
            dayButton.textContent = daySymbols[dayIdx];

            dayButton.setAttribute("data-habit-id", habit.id);
            dayButton.setAttribute("data-day-index", dayIdx);

            dayButton.addEventListener("click", function (event) {
                var hId = Number(event.currentTarget.getAttribute("data-habit-id"));
                var dIndex = Number(event.currentTarget.getAttribute("data-day-index"));
                toggleCheck(hId, dIndex);
            });

            daysContainer.appendChild(dayButton);
        }
        card.appendChild(daysContainer);

        var delButton = document.createElement("button");
        delButton.type = "button";
        delButton.className = "btn btn-del";
        delButton.textContent = "حذف";
        delButton.setAttribute("data-habit-id", habit.id);

        delButton.addEventListener("click", function (event) {
            var hId = Number(event.currentTarget.getAttribute("data-habit-id"));
            deleteHabit(hId);
        });

        card.appendChild(delButton);
        habitsContainer.appendChild(card);
    }

    calculateStats();
}

function toggleCheck(habitId, dayIndex) {
    for (var i = 0; i < habits.length; i = i + 1) {
        if (habits[i].id === habitId) {
            habits[i].checks[dayIndex] = !habits[i].checks[dayIndex];
            break;
        }
    }
    renderHabits();
}

function deleteHabit(habitId) {
    var filtered = [];
    for (var i = 0; i < habits.length; i = i + 1) {
        if (habits[i].id !== habitId) {
            filtered.push(habits[i]);
        }
    }
    habits = filtered;
    renderHabits();
}

habitForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var rawTitle = habitInput.value;
    var cleanTitle = rawTitle.trim();

    if (cleanTitle === "") {
        alert("لطفاً عنوان عادت را خالی نگذارید.");
        return;
    }

    var newHabit = {
        id: Date.now(),
        title: cleanTitle,
        checks: [false, false, false, false, false, false, false]
    };

    habits.push(newHabit);
    habitInput.value = "";
    renderHabits();
});

resetBtn.addEventListener("click", function () {
    var confirmed = confirm("آیا از پاک کردن تیک‌های همه روزها اطمینان دارید؟");
    if (!confirmed) {
        return;
    }

    for (var i = 0; i < habits.length; i = i + 1) {
        for (var j = 0; j < 7; j = j + 1) {
            habits[i].checks[j] = false;
        }
    }
    renderHabits();
});

renderHabits();
