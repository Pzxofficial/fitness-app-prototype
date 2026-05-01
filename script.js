const form = document.querySelector("#planForm");
const regenerateBtn = document.querySelector("#regenerateBtn");
const errorMessage = document.querySelector("#errorMessage");
const planTitle = document.querySelector("#planTitle");
const planMeta = document.querySelector("#planMeta");
const summary = document.querySelector("#summary");
const weeklyPlan = document.querySelector("#weeklyPlan");

let lastInputs = null;
let regenerateCount = 0;

const libraries = {
  home_none: {
    push: [
      ["Incline Push-up", "Keep body straight, lower chest under control."],
      ["Push-up", "Brace core and keep elbows about 45 degrees from body."],
      ["Pike Push-up", "Push hips high and lower head between hands."],
      ["Chair Dip", "Keep shoulders down and bend elbows slowly."]
    ],
    pull: [
      ["Superman Pull", "Lift chest, pull elbows toward ribs, squeeze upper back."],
      ["Reverse Snow Angel", "Keep arms long and move slowly on the floor."],
      ["Towel Row Isometric", "Pull hard against a towel for controlled tension."],
      ["Prone W Raise", "Squeeze shoulder blades and keep neck relaxed."]
    ],
    legs: [
      ["Bodyweight Squat", "Sit hips back, knees track over toes."],
      ["Reverse Lunge", "Step back softly and drive through the front heel."],
      ["Glute Bridge", "Squeeze glutes at the top without arching lower back."],
      ["Wall Sit", "Hold thighs near parallel and breathe steadily."],
      ["Single-leg Calf Raise", "Pause at the top and lower slowly."]
    ],
    core: [
      ["Plank", "Brace abs and keep ribs down."],
      ["Dead Bug", "Move slowly while lower back stays close to floor."],
      ["Mountain Climber", "Drive knees forward while shoulders stay over wrists."],
      ["Side Plank", "Keep hips stacked and lifted."]
    ],
    cardio: [
      ["Jumping Jacks", "Land softly and keep a steady rhythm."],
      ["High Knees", "Stay tall and pump arms fast."],
      ["Burpee Step-back", "Step back instead of jumping if needed."],
      ["Fast March in Place", "Move arms hard and keep breathing controlled."]
    ]
  },
  home_basic: {
    push: [
      ["Dumbbell Floor Press", "Lower elbows gently and press weights over chest."],
      ["Dumbbell Shoulder Press", "Brace core and press overhead without leaning back."],
      ["Resistance Band Chest Press", "Press forward and control the return."],
      ["Push-up", "Keep body straight and move with control."]
    ],
    pull: [
      ["One-arm Dumbbell Row", "Pull elbow toward hip and avoid twisting."],
      ["Resistance Band Row", "Squeeze shoulder blades together at the end."],
      ["Band Face Pull", "Pull toward face with elbows high."],
      ["Dumbbell Reverse Fly", "Use light weight and keep chest supported if possible."]
    ],
    legs: [
      ["Goblet Squat", "Hold weight close and keep chest tall."],
      ["Dumbbell Romanian Deadlift", "Hinge at hips and keep back neutral."],
      ["Dumbbell Reverse Lunge", "Step back and drive through front foot."],
      ["Weighted Glute Bridge", "Pause at the top and squeeze glutes."],
      ["Farmer Carry", "Walk tall with shoulders packed down."]
    ],
    core: [
      ["Weighted Dead Bug", "Move slowly and keep ribs down."],
      ["Russian Twist", "Rotate ribs, not just arms."],
      ["Plank Shoulder Tap", "Keep hips quiet while tapping shoulders."],
      ["Suitcase Carry", "Walk tall and resist leaning sideways."]
    ],
    cardio: [
      ["Jump Rope", "Use small jumps and relaxed shoulders."],
      ["Kettlebell Swing", "Hinge with hips and snap glutes forward."],
      ["Dumbbell Thruster", "Squat then press smoothly overhead."],
      ["Step-up", "Drive through the working leg and control down."]
    ]
  },
  gym: {
    push: [
      ["Bench Press", "Pin shoulder blades and press with control."],
      ["Incline Dumbbell Press", "Lower slowly and press without bouncing."],
      ["Machine Chest Press", "Keep wrists stacked and elbows controlled."],
      ["Seated Shoulder Press", "Brace core and press overhead smoothly."],
      ["Cable Triceps Pressdown", "Keep elbows pinned near ribs."]
    ],
    pull: [
      ["Lat Pulldown", "Pull bar to upper chest and avoid swinging."],
      ["Seated Cable Row", "Pull elbows back and squeeze shoulder blades."],
      ["Chest-supported Row", "Keep chest down and row with elbows."],
      ["Face Pull", "Pull rope toward face with high elbows."],
      ["Dumbbell Curl", "Keep elbows still and lower slowly."]
    ],
    legs: [
      ["Back Squat", "Brace core and keep knees tracking over toes."],
      ["Leg Press", "Lower under control and do not lock knees hard."],
      ["Romanian Deadlift", "Hinge at hips and keep bar close."],
      ["Walking Lunge", "Step long and keep torso tall."],
      ["Leg Curl", "Curl smoothly and pause at peak contraction."],
      ["Calf Raise Machine", "Pause at top and stretch at bottom."]
    ],
    core: [
      ["Cable Crunch", "Curl ribs toward hips without pulling with arms."],
      ["Hanging Knee Raise", "Lift knees by curling pelvis upward."],
      ["Pallof Press", "Press cable straight and resist rotation."],
      ["Weighted Plank", "Brace hard and keep body straight."]
    ],
    cardio: [
      ["Treadmill Incline Walk", "Walk tall and keep a challenging pace."],
      ["Bike Intervals", "Push hard during work periods, easy during rest."],
      ["Rowing Machine", "Drive legs first, then pull handle to ribs."],
      ["Sled Push", "Lean forward and drive with powerful steps."]
    ]
  }
};

const splitTemplates = {
  beginner: ["Full Body A", "Full Body B", "Cardio + Core", "Full Body C", "Mobility + Core", "Full Body D", "Active Recovery"],
  intermediateLow: ["Upper Body", "Lower Body", "Cardio + Core", "Upper Body Strength", "Lower Body Strength", "Conditioning", "Mobility"],
  intermediateHigh: ["Push", "Pull", "Legs", "Cardio + Core", "Upper Body", "Lower Body", "Mobility"],
  advanced: ["Push Strength", "Pull Strength", "Legs Strength", "Push Hypertrophy", "Pull Hypertrophy", "Legs Hypertrophy", "Conditioning + Core"]
};

function readInputs() {
  return {
    age: Number(document.querySelector("#age").value),
    gender: document.querySelector("#gender").value,
    height: Number(document.querySelector("#height").value),
    weight: Number(document.querySelector("#weight").value),
    level: document.querySelector("#level").value,
    goal: document.querySelector("#goal").value,
    location: document.querySelector("#location").value,
    equipment: document.querySelector("#equipment").value,
    days: Number(document.querySelector("#days").value),
    minutes: Number(document.querySelector("#minutes").value)
  };
}

function validateInputs(inputs) {
  if (!inputs.age || !inputs.gender || !inputs.height || !inputs.weight || !inputs.level || !inputs.goal || !inputs.location || !inputs.equipment || !inputs.days || !inputs.minutes) {
    return "Please fill every field before generating a plan.";
  }

  if (inputs.age < 12 || inputs.age > 90) return "Age must be between 12 and 90.";
  if (inputs.height < 100 || inputs.height > 240) return "Height must be between 100 cm and 240 cm.";
  if (inputs.weight < 30 || inputs.weight > 250) return "Weight must be between 30 kg and 250 kg.";
  if (inputs.days < 1 || inputs.days > 7) return "Days per week must be between 1 and 7.";
  if (inputs.minutes < 20 || inputs.minutes > 120) return "Time per session must be between 20 and 120 minutes.";

  return "";
}

function getLibraryKey(inputs) {
  if (inputs.location === "gym") return "gym";
  if (inputs.equipment === "none") return "home_none";
  return "home_basic";
}

function getSplit(inputs) {
  if (inputs.level === "beginner") return splitTemplates.beginner;
  if (inputs.level === "intermediate" && inputs.days <= 4) return splitTemplates.intermediateLow;
  if (inputs.level === "intermediate") return splitTemplates.intermediateHigh;
  return splitTemplates.advanced;
}

function generatePlan(inputs) {
  const library = libraries[getLibraryKey(inputs)];
  const split = getSplit(inputs);
  const plan = [];

  for (let day = 0; day < inputs.days; day++) {
    const focus = split[(day + regenerateCount) % split.length];
    plan.push(buildDay(day + 1, focus, inputs, library, day));
  }

  return plan;
}

function buildDay(dayNumber, focus, inputs, library, dayIndex) {
  const jointFriendly = needsJointFriendly(inputs);
  const warmupMinutes = jointFriendly ? 10 : inputs.minutes >= 45 ? 8 : 5;
  const cooldownMinutes = inputs.minutes >= 50 ? 8 : 5;
  const mainCount = getExerciseCount(inputs);
  const categories = getCategoriesForFocus(focus, inputs.goal);
  const exercises = [];

  for (let i = 0; i < mainCount; i++) {
    const category = categories[i % categories.length];
    const item = pickExercise(library[category], i + dayIndex + regenerateCount);
    exercises.push({
      name: item[0],
      dose: getDose(inputs, category, i),
      instruction: item[1]
    });
  }

  const cardio = getCardioBlock(inputs, library, focus, dayIndex, jointFriendly);

  return {
    dayNumber,
    focus,
    warmup: getWarmup(inputs, warmupMinutes),
    exercises,
    cardio,
    cooldown: getCooldown(inputs, cooldownMinutes)
  };
}

function getCategoriesForFocus(focus, goal) {
  const lower = focus.toLowerCase();

  if (lower.includes("push")) return ["push", "push", "core"];
  if (lower.includes("pull")) return ["pull", "pull", "core"];
  if (lower.includes("legs") || lower.includes("lower")) return ["legs", "legs", "core"];
  if (lower.includes("upper")) return ["push", "pull", "push", "pull", "core"];
  if (lower.includes("cardio") || lower.includes("conditioning")) return ["cardio", "core", "legs", "core"];
  if (lower.includes("mobility") || lower.includes("recovery")) return ["core", "legs", "pull"];

  if (goal === "fat_loss") return ["legs", "push", "pull", "core", "cardio"];
  return ["legs", "push", "pull", "core"];
}

function getExerciseCount(inputs) {
  if (inputs.minutes < 30) return 3;
  if (inputs.level === "advanced" && inputs.minutes >= 60) return 6;
  if (inputs.level !== "beginner" && inputs.minutes >= 45) return 5;
  return 4;
}

function getDose(inputs, category, index) {
  if (category === "core") {
    if (inputs.level === "beginner") return "3 x 20-30 sec";
    if (inputs.level === "intermediate") return "3 x 30-45 sec";
    return "4 x 45-60 sec";
  }

  if (category === "cardio") {
    if (inputs.goal === "fat_loss") return "6 rounds x 30 sec";
    return "4 rounds x 40 sec";
  }

  if (inputs.goal === "strength") {
    if (inputs.level === "beginner") return "3 x 6-8";
    if (inputs.level === "intermediate") return "4 x 4-6";
    return index < 2 ? "5 x 3-5" : "4 x 5-6";
  }

  if (inputs.goal === "muscle_gain") {
    if (inputs.level === "beginner") return "3 x 10-12";
    if (inputs.level === "intermediate") return "4 x 8-12";
    return "4 x 8-10";
  }

  if (inputs.goal === "fat_loss") {
    if (inputs.level === "beginner") return "3 x 12-15";
    return "4 x 12-15";
  }

  if (inputs.level === "advanced") return "4 x 8-12";
  return "3 x 10-12";
}

function getCardioBlock(inputs, library, focus, dayIndex, jointFriendly) {
  const cardioExercise = jointFriendly
    ? getLowImpactCardio(inputs, library)
    : pickExercise(library.cardio, dayIndex + regenerateCount);

  if (inputs.goal === "fat_loss") {
    return {
      title: "Fat-loss cardio",
      text: inputs.level === "beginner" || jointFriendly
        ? `${cardioExercise[0]}: 12-18 minutes steady pace. ${cardioExercise[1]}`
        : `${cardioExercise[0]}: 10 rounds of 30 sec hard / 60 sec easy. ${cardioExercise[1]}`
    };
  }

  if (focus.toLowerCase().includes("cardio") || focus.toLowerCase().includes("conditioning")) {
    return {
      title: "Conditioning",
      text: `${cardioExercise[0]}: ${inputs.minutes >= 45 ? "15-20" : "10-12"} minutes moderate effort. ${cardioExercise[1]}`
    };
  }

  if (inputs.goal === "general_fitness" && dayIndex % 2 === 1) {
    return {
      title: "Fitness finisher",
      text: `${cardioExercise[0]}: 8 minutes easy-to-moderate effort. ${cardioExercise[1]}`
    };
  }

  return null;
}

function getWarmup(inputs, minutes) {
  const jointNote = needsJointFriendly(inputs)
    ? " Keep it low impact and spend extra time on ankles, hips, and shoulders."
    : "";

  if (inputs.location === "gym") {
    return `${minutes} min: light treadmill/bike, arm circles, hip hinges, bodyweight squats, and one easy warm-up set.${jointNote}`;
  }

  return `${minutes} min: march in place, arm circles, hip openers, inchworms, bodyweight squats, and easy lunges.${jointNote}`;
}

function getCooldown(inputs, minutes) {
  const extra = inputs.goal === "strength" || inputs.goal === "muscle_gain"
    ? "Add slow breathing to bring heart rate down."
    : "Keep the pace calm and nasal breathing steady.";

  return `${minutes} min: hamstring stretch, quad stretch, chest opener, child pose, and deep breathing. ${extra}`;
}

function pickExercise(list, index) {
  return list[index % list.length];
}

function getLowImpactCardio(inputs, library) {
  if (inputs.location === "gym") {
    return ["Bike or Incline Walk", "Keep the effort steady and avoid all-out sprints."];
  }

  if (inputs.equipment === "basic") {
    return ["Step-up or Jump Rope March", "Use a controlled rhythm and avoid hard landings."];
  }

  return ["Fast March in Place", "Move arms hard, keep feet light, and breathe steadily."];
}

function needsJointFriendly(inputs) {
  const bmi = inputs.weight / Math.pow(inputs.height / 100, 2);
  return inputs.age >= 45 || bmi >= 30;
}

function renderPlan(inputs, plan) {
  const bmi = inputs.weight / Math.pow(inputs.height / 100, 2);
  const equipmentLabel = getEquipmentLabel(inputs);
  const goalLabel = labelize(inputs.goal);

  planTitle.textContent = `${capitalize(inputs.level)} ${goalLabel} plan`;
  planMeta.textContent = `${inputs.days} days/week - ${inputs.minutes} min/session`;

  summary.className = "summary";
  summary.innerHTML = `
    <div class="summary-item"><span>Profile</span><strong>${inputs.age} yrs - ${inputs.gender}</strong></div>
    <div class="summary-item"><span>BMI</span><strong>${bmi.toFixed(1)}</strong></div>
    <div class="summary-item"><span>Location</span><strong>${inputs.location} - ${equipmentLabel}</strong></div>
    <div class="summary-item"><span>Logic</span><strong>${getLogicLabel(inputs)}</strong></div>
  `;

  weeklyPlan.innerHTML = plan.map((day, index) => `
    <article class="day-card" style="animation-delay: ${index * 55}ms">
      <div class="day-header">
        <h3>Day ${day.dayNumber} - ${day.focus}</h3>
        <span>${inputs.minutes} min</span>
      </div>
      <div class="day-body">
        <section>
          <p class="section-title">Warm-up</p>
          <p class="simple-block">${day.warmup}</p>
        </section>

        <section>
          <p class="section-title">Main workout</p>
          <div class="exercise-list">
            ${day.exercises.map(exercise => `
              <div class="exercise-row">
                <div class="exercise-name">${exercise.name}</div>
                <div class="exercise-dose">${exercise.dose}</div>
                <div class="exercise-note">${exercise.instruction}</div>
              </div>
            `).join("")}
          </div>
        </section>

        ${day.cardio ? `
          <section class="cardio-block">
            <strong>${day.cardio.title}</strong>
            <span>${day.cardio.text}</span>
          </section>
        ` : ""}

        <section>
          <p class="section-title">Cooldown / stretching</p>
          <p class="simple-block">${day.cooldown}</p>
        </section>
      </div>
    </article>
  `).join("");
}

function getEquipmentLabel(inputs) {
  if (inputs.location === "gym") return "machines + weights";
  if (inputs.equipment === "none") return "bodyweight only";
  if (inputs.equipment === "basic") return "basic equipment";
  return "full gym equipment";
}

function getLogicLabel(inputs) {
  if (inputs.level === "beginner") return "full body";
  if (inputs.level === "intermediate" && inputs.days <= 4) return "upper/lower";
  if (inputs.level === "intermediate") return "push/pull/legs";
  return "advanced volume";
}

function labelize(value) {
  return value.replaceAll("_", " ");
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function handleGenerate(event) {
  event.preventDefault();
  const inputs = readInputs();
  const error = validateInputs(inputs);

  if (error) {
    errorMessage.textContent = error;
    return;
  }

  errorMessage.textContent = "";
  lastInputs = inputs;
  regenerateCount = 0;
  renderPlan(inputs, generatePlan(inputs));
}

function handleRegenerate() {
  const inputs = lastInputs || readInputs();
  const error = validateInputs(inputs);

  if (error) {
    errorMessage.textContent = "Generate a valid plan first, then regenerate.";
    return;
  }

  errorMessage.textContent = "";
  lastInputs = inputs;
  regenerateCount += 1;
  renderPlan(inputs, generatePlan(inputs));
}

form.addEventListener("submit", handleGenerate);
regenerateBtn.addEventListener("click", handleRegenerate);
