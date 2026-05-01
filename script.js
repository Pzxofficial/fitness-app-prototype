const form = document.querySelector("#planForm");
const regenerateBtn = document.querySelector("#regenerateBtn");
const errorMessage = document.querySelector("#errorMessage");
const planTitle = document.querySelector("#planTitle");
const planMeta = document.querySelector("#planMeta");
const summary = document.querySelector("#summary");
const weeklyPlan = document.querySelector("#weeklyPlan");
const flashcardView = document.querySelector("#flashcardView");
const flashCard = document.querySelector("#flashCard");
const flashProgress = document.querySelector("#flashProgress");
const prevExerciseBtn = document.querySelector("#prevExercise");
const nextExerciseBtn = document.querySelector("#nextExercise");
const dashboardTitle = document.querySelector("#dashboardTitle");
const dashboardText = document.querySelector("#dashboardText");
const dashboardStats = document.querySelector("#dashboardStats");
const dashboardPreview = document.querySelector("#dashboardPreview");

let lastInputs = null;
let lastPlan = [];
let regenerateCount = 0;
let flashItems = [];
let currentFlashIndex = 0;
let currentView = "detailed";

const exercisePools = {
  bodyweight: {
    push: [
      ["Incline Push-up", "Keep your body straight and lower your chest under control."],
      ["Push-up", "Brace your core and keep elbows about 45 degrees from your body."],
      ["Pike Push-up", "Push hips high and lower your head between your hands."],
      ["Chair Dip", "Keep shoulders down and bend elbows slowly."]
    ],
    pull: [
      ["Superman Pull", "Lift your chest, pull elbows toward ribs, and squeeze your upper back."],
      ["Reverse Snow Angel", "Keep arms long and move slowly on the floor."],
      ["Towel Row Isometric", "Pull hard against a towel and hold steady tension."],
      ["Prone W Raise", "Squeeze shoulder blades and keep your neck relaxed."]
    ],
    legs: [
      ["Bodyweight Squat", "Sit hips back and keep knees tracking over toes."],
      ["Reverse Lunge", "Step back softly and drive through your front heel."],
      ["Glute Bridge", "Squeeze glutes at the top without arching your lower back."],
      ["Wall Sit", "Hold thighs near parallel and breathe steadily."],
      ["Single-leg Calf Raise", "Pause at the top and lower slowly."]
    ],
    core: [
      ["Plank", "Brace your abs and keep your ribs down."],
      ["Dead Bug", "Move slowly while your lower back stays close to the floor."],
      ["Mountain Climber", "Drive knees forward while shoulders stay over wrists."],
      ["Side Plank", "Keep hips stacked and lifted."]
    ],
    cardio: [
      ["Fast March in Place", "Move arms hard, keep feet light, and breathe steadily."],
      ["Jumping Jacks", "Land softly and keep a steady rhythm."],
      ["Burpee Step-back", "Step back instead of jumping if you need low impact."],
      ["High Knees", "Stay tall and pump your arms fast."]
    ]
  },
  dumbbells: {
    push: [
      ["Dumbbell Floor Press", "Lower elbows gently and press weights over your chest."],
      ["Dumbbell Shoulder Press", "Brace your core and press overhead without leaning back."],
      ["Dumbbell Lateral Raise", "Raise to shoulder height and control the lowering."],
      ["Dumbbell Chest Fly", "Use a slight elbow bend and move slowly."]
    ],
    pull: [
      ["One-arm Dumbbell Row", "Pull your elbow toward your hip and avoid twisting."],
      ["Dumbbell Reverse Fly", "Use light weight and squeeze your upper back."],
      ["Dumbbell Pullover", "Keep ribs down and pull weight back over your chest."],
      ["Dumbbell Curl", "Keep elbows still and lower slowly."]
    ],
    legs: [
      ["Goblet Squat", "Hold the weight close and keep your chest tall."],
      ["Dumbbell Romanian Deadlift", "Hinge at your hips and keep your back neutral."],
      ["Dumbbell Reverse Lunge", "Step back and drive through your front foot."],
      ["Weighted Glute Bridge", "Pause at the top and squeeze your glutes."],
      ["Farmer Carry", "Walk tall with shoulders packed down."]
    ],
    core: [
      ["Weighted Dead Bug", "Move slowly and keep ribs down."],
      ["Russian Twist", "Rotate your ribs, not just your arms."],
      ["Suitcase Carry", "Walk tall and resist leaning sideways."],
      ["Dumbbell Side Bend", "Move slowly and avoid twisting."]
    ],
    cardio: [
      ["Dumbbell Thruster", "Squat then press smoothly overhead."],
      ["Dumbbell Swing", "Hinge with hips and keep arms relaxed."],
      ["Step-up", "Drive through the working leg and control the way down."],
      ["Dumbbell Complex", "Move through exercises with clean form and short rests."]
    ]
  },
  bands: {
    push: [
      ["Band Chest Press", "Press forward and control the band on the way back."],
      ["Band Shoulder Press", "Stand tall and press without arching your back."],
      ["Band Triceps Pressdown", "Keep elbows pinned near your ribs."],
      ["Band Push-up", "Keep the band secure and press evenly."]
    ],
    pull: [
      ["Band Row", "Squeeze shoulder blades together at the end."],
      ["Band Face Pull", "Pull toward your face with elbows high."],
      ["Band Lat Pulldown", "Pull elbows down toward your ribs."],
      ["Band Curl", "Keep wrists straight and control the return."]
    ],
    legs: [
      ["Band Squat", "Push knees out gently against the band."],
      ["Band Romanian Deadlift", "Hinge at hips and keep band tension."],
      ["Band Lateral Walk", "Stay low and keep steps controlled."],
      ["Band Glute Bridge", "Push knees out and squeeze glutes at the top."]
    ],
    core: [
      ["Pallof Press", "Press straight out and resist rotation."],
      ["Band Wood Chop", "Rotate through your torso under control."],
      ["Band Dead Bug", "Keep ribs down while the band adds tension."],
      ["Anti-rotation Hold", "Hold still while the band pulls sideways."]
    ],
    cardio: [
      ["Band Squat to Press", "Stand tall and press after each squat."],
      ["Band Speed Row", "Keep quick reps clean and controlled."],
      ["Band Skater Step", "Step side to side against light tension."],
      ["Band March", "Drive knees up while keeping posture tall."]
    ]
  },
  barbell: {
    push: [
      ["Barbell Bench Press", "Pin shoulder blades and press with control."],
      ["Overhead Press", "Brace your core and press straight overhead."],
      ["Close-grip Bench Press", "Keep elbows tucked and control the descent."],
      ["Landmine Press", "Press forward and up while ribs stay down."]
    ],
    pull: [
      ["Barbell Row", "Hinge at hips and pull the bar toward lower ribs."],
      ["Rack Pull", "Brace hard and keep the bar close to your body."],
      ["Barbell Curl", "Keep elbows still and avoid swinging."],
      ["Pendlay Row", "Start each rep from the floor with a flat back."]
    ],
    legs: [
      ["Back Squat", "Brace core and keep knees tracking over toes."],
      ["Front Squat", "Keep elbows high and torso tall."],
      ["Romanian Deadlift", "Hinge at hips and keep the bar close."],
      ["Hip Thrust", "Pause at the top and keep ribs down."]
    ],
    core: [
      ["Barbell Rollout", "Brace hard and only go as far as you control."],
      ["Landmine Rotation", "Rotate hips and ribs together."],
      ["Suitcase Barbell Hold", "Stand tall and resist leaning."],
      ["Front Rack Carry", "Brace your core and walk slowly."]
    ],
    cardio: [
      ["Barbell Complex", "Use light weight and move through lifts without long rests."],
      ["Landmine Squat Press", "Squat then press the bar path forward."],
      ["Empty Bar Circuit", "Keep reps fast but technically clean."],
      ["Deadlift High Pull", "Use light weight and drive with legs."]
    ]
  },
  machines: {
    push: [
      ["Machine Chest Press", "Keep wrists stacked and elbows controlled."],
      ["Pec Deck", "Bring handles together without shrugging."],
      ["Machine Shoulder Press", "Press smoothly and avoid locking out hard."],
      ["Cable Triceps Pressdown", "Keep elbows pinned and move only forearms."]
    ],
    pull: [
      ["Lat Pulldown", "Pull bar to upper chest and avoid swinging."],
      ["Seated Cable Row", "Pull elbows back and squeeze shoulder blades."],
      ["Chest-supported Row", "Keep chest down and row with elbows."],
      ["Cable Face Pull", "Pull rope toward your face with high elbows."]
    ],
    legs: [
      ["Leg Press", "Lower under control and avoid hard knee lockout."],
      ["Leg Curl", "Curl smoothly and pause at peak contraction."],
      ["Leg Extension", "Lift under control and squeeze your quads."],
      ["Calf Raise Machine", "Pause at top and stretch at bottom."]
    ],
    core: [
      ["Cable Crunch", "Curl ribs toward hips without pulling with arms."],
      ["Cable Pallof Press", "Press straight forward and resist rotation."],
      ["Captain's Chair Knee Raise", "Lift knees by curling your pelvis upward."],
      ["Cable Wood Chop", "Rotate through your trunk under control."]
    ],
    cardio: [
      ["Treadmill Incline Walk", "Walk tall and keep a challenging pace."],
      ["Bike Intervals", "Push hard during work periods and easy during rest."],
      ["Rowing Machine", "Drive legs first, then pull handle to ribs."],
      ["Elliptical Steady State", "Keep effort smooth and posture tall."]
    ]
  }
};

const splitTemplates = {
  beginner: ["Full Body A", "Full Body B", "Cardio + Core", "Full Body C", "Mobility + Core", "Full Body D", "Active Recovery"],
  intermediateLow: ["Upper Body", "Lower Body", "Cardio + Core", "Upper Body Strength", "Lower Body Strength", "Conditioning", "Mobility"],
  intermediateHigh: ["Push", "Pull", "Legs", "Cardio + Core", "Upper Body", "Lower Body", "Mobility"],
  advanced: ["Push Strength", "Pull Strength", "Legs Strength", "Push Hypertrophy", "Pull Hypertrophy", "Legs Hypertrophy", "Conditioning + Core"],
  calisthenics: ["Push Skill", "Pull Skill", "Legs + Core", "Cardio + Core", "Push Volume", "Pull Volume", "Mobility"]
};

const goalLabels = {
  fat_loss: "Fat loss",
  muscle_gain: "Muscle gain",
  strength: "Strength",
  general_fitness: "General fitness",
  athletic_body: "Athletic body",
  calisthenics_body: "Calisthenics body"
};

const equipmentLabels = {
  none: "None",
  dumbbells: "Dumbbells",
  barbell: "Barbell",
  bands: "Resistance bands",
  machines: "Machines",
  full_gym: "Full gym"
};

function selectedValues(name) {
  return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(input => input.value);
}

function readInputs() {
  const equipment = normalizeEquipment(selectedValues("equipment"));

  return {
    age: Number(document.querySelector("#age").value),
    gender: document.querySelector("#gender").value,
    height: Number(document.querySelector("#height").value),
    weight: Number(document.querySelector("#weight").value),
    level: document.querySelector("#level").value,
    goals: selectedValues("goals"),
    location: document.querySelector("#location").value,
    equipment,
    days: Number(document.querySelector("#days").value),
    minutes: Number(document.querySelector("#minutes").value)
  };
}

function normalizeEquipment(equipment) {
  if (equipment.length > 1 && equipment.includes("none")) {
    return equipment.filter(item => item !== "none");
  }

  return equipment;
}

function validateInputs(inputs) {
  if (!inputs.age || !inputs.gender || !inputs.height || !inputs.weight || !inputs.level || !inputs.location || !inputs.days || !inputs.minutes) {
    return "Please fill every basic field before generating a plan.";
  }

  if (!inputs.goals.length) return "Select at least one goal.";
  if (!inputs.equipment.length) return "Select at least one equipment option.";
  if (inputs.location === "gym" && inputs.equipment.length === 1 && inputs.equipment[0] === "none") {
    return "For gym workouts, choose dumbbells, barbell, machines, or full gym equipment.";
  }
  if (inputs.age < 12 || inputs.age > 90) return "Age must be between 12 and 90.";
  if (inputs.height < 100 || inputs.height > 240) return "Height must be between 100 cm and 240 cm.";
  if (inputs.weight < 30 || inputs.weight > 250) return "Weight must be between 30 kg and 250 kg.";
  if (inputs.days < 1 || inputs.days > 7) return "Days per week must be between 1 and 7.";
  if (inputs.minutes < 20 || inputs.minutes > 120) return "Time per session must be between 20 and 120 minutes.";

  return "";
}

function generatePlan(inputs) {
  const split = getSplit(inputs);
  const plan = [];

  for (let day = 0; day < inputs.days; day++) {
    const focus = split[(day + regenerateCount) % split.length];
    plan.push(buildDay(day + 1, focus, inputs, day));
  }

  return plan;
}

function buildDay(dayNumber, focus, inputs, dayIndex) {
  const jointFriendly = needsJointFriendly(inputs);
  const warmupMinutes = jointFriendly ? 10 : inputs.minutes >= 45 ? 8 : 5;
  const cooldownMinutes = inputs.minutes >= 50 ? 8 : 5;
  const mainCount = getExerciseCount(inputs);
  const categories = getCategoriesForFocus(focus, inputs);
  const exercises = [];

  for (let i = 0; i < mainCount; i++) {
    const category = categories[i % categories.length];
    const item = pickExercise(category, inputs, i + dayIndex + regenerateCount);

    exercises.push({
      name: item.name,
      dose: getDose(inputs, category, i),
      instruction: item.instruction,
      weight: getWeightGuidance(inputs, item.source),
      alternatives: getAlternatives(category, inputs, item.name, i + dayIndex)
    });
  }

  return {
    dayNumber,
    focus,
    warmup: getWarmup(inputs, warmupMinutes),
    exercises,
    cardio: getCardioBlock(inputs, focus, dayIndex, jointFriendly),
    cooldown: getCooldown(inputs, cooldownMinutes)
  };
}

function getSplit(inputs) {
  if (hasGoal(inputs, "calisthenics_body")) return splitTemplates.calisthenics;
  if (inputs.level === "beginner") return splitTemplates.beginner;
  if (inputs.level === "intermediate" && inputs.days <= 4) return splitTemplates.intermediateLow;
  if (inputs.level === "intermediate") return splitTemplates.intermediateHigh;
  return splitTemplates.advanced;
}

function getCategoriesForFocus(focus, inputs) {
  const lower = focus.toLowerCase();

  if (lower.includes("push")) return hasGoal(inputs, "calisthenics_body") ? ["push", "core", "push"] : ["push", "push", "core"];
  if (lower.includes("pull")) return hasGoal(inputs, "calisthenics_body") ? ["pull", "core", "pull"] : ["pull", "pull", "core"];
  if (lower.includes("legs") || lower.includes("lower")) return ["legs", "legs", "core"];
  if (lower.includes("upper")) return ["push", "pull", "push", "pull", "core"];
  if (lower.includes("cardio") || lower.includes("conditioning")) return ["cardio", "core", "legs", "core"];
  if (lower.includes("mobility") || lower.includes("recovery")) return ["core", "legs", "pull"];

  if (hasGoal(inputs, "fat_loss") && hasGoal(inputs, "muscle_gain")) return ["legs", "push", "pull", "core", "cardio"];
  if (hasGoal(inputs, "athletic_body")) return ["legs", "push", "pull", "cardio", "core"];
  if (hasGoal(inputs, "fat_loss")) return ["legs", "push", "pull", "core", "cardio"];
  return ["legs", "push", "pull", "core"];
}

function pickExercise(category, inputs, index) {
  const candidates = getExerciseCandidates(category, inputs);
  return candidates[index % candidates.length];
}

function getExerciseCandidates(category, inputs) {
  const sourceNames = getAllowedSources(inputs);
  const candidates = [];

  sourceNames.forEach(sourceName => {
    const list = exercisePools[sourceName]?.[category] || [];
    list.forEach(item => {
      candidates.push({
        name: item[0],
        instruction: item[1],
        source: sourceName
      });
    });
  });

  if (candidates.length) return candidates;

  return exercisePools.bodyweight[category].map(item => ({
    name: item[0],
    instruction: item[1],
    source: "bodyweight"
  }));
}

function getAllowedSources(inputs) {
  const sources = ["bodyweight"];

  if (inputs.equipment.includes("full_gym")) {
    sources.push("dumbbells", "bands", "barbell", "machines");
    return prioritizeSources(sources, inputs);
  }

  if (inputs.equipment.includes("dumbbells")) sources.push("dumbbells");
  if (inputs.equipment.includes("bands")) sources.push("bands");
  if (inputs.equipment.includes("barbell")) sources.push("barbell");
  if (inputs.equipment.includes("machines")) sources.push("machines");

  if (inputs.location === "gym" && sources.length === 1) {
    sources.push("dumbbells", "machines");
  }

  return prioritizeSources([...new Set(sources)], inputs);
}

function prioritizeSources(sources, inputs) {
  if (hasGoal(inputs, "calisthenics_body") || inputs.equipment.includes("none")) {
    return ["bodyweight", ...sources.filter(source => source !== "bodyweight")];
  }

  if (hasGoal(inputs, "strength")) {
    return ["barbell", "machines", "dumbbells", "bands", "bodyweight"].filter(source => sources.includes(source));
  }

  return sources;
}

function getAlternatives(category, inputs, currentName, seed) {
  return getExerciseCandidates(category, inputs)
    .filter(item => item.name !== currentName)
    .slice(seed % 2, seed % 2 + 2)
    .map(item => item.name);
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
    if (hasGoal(inputs, "fat_loss")) return "6 rounds x 30 sec";
    return "4 rounds x 40 sec";
  }

  if (hasGoal(inputs, "calisthenics_body")) {
    if (inputs.level === "beginner") return "3 x 6-10";
    if (inputs.level === "intermediate") return "4 x 8-12";
    return "5 x 6-12";
  }

  if (hasGoal(inputs, "strength")) {
    if (inputs.level === "beginner") return "3 x 6-8";
    if (inputs.level === "intermediate") return "4 x 4-6";
    return index < 2 ? "5 x 3-5" : "4 x 5-6";
  }

  if (hasGoal(inputs, "muscle_gain")) {
    if (inputs.level === "beginner") return "3 x 10-12";
    if (inputs.level === "intermediate") return "4 x 8-12";
    return "4 x 8-10";
  }

  if (hasGoal(inputs, "fat_loss")) {
    if (inputs.level === "beginner") return "3 x 12-15";
    return "4 x 12-15";
  }

  if (inputs.level === "advanced") return "4 x 8-12";
  return "3 x 10-12";
}

function getWeightGuidance(inputs, source) {
  const base = source === "bodyweight"
    ? "Use body angle, tempo, or range of motion to scale difficulty."
    : "Pick load using RPE: how hard the set feels from 1-10.";

  if (inputs.level === "beginner") {
    return `${base} Beginner: light effort, 3-4 reps in reserve, focus on form.`;
  }

  if (inputs.level === "intermediate") {
    return `${base} Intermediate: moderate load, last reps challenging, 1-3 reps in reserve.`;
  }

  return `${base} Advanced: heavy or hard variation, near failure with 0-2 reps in reserve while form stays clean.`;
}

function getCardioBlock(inputs, focus, dayIndex, jointFriendly) {
  const cardioExercise = jointFriendly
    ? getLowImpactCardio(inputs)
    : pickExercise("cardio", inputs, dayIndex + regenerateCount);

  if (hasGoal(inputs, "fat_loss")) {
    const hybridText = hasGoal(inputs, "muscle_gain") ? "Keep this controlled so strength work still recovers." : "Push effort while keeping form clean.";
    return {
      title: hasGoal(inputs, "muscle_gain") ? "Hybrid fat-loss finisher" : "Fat-loss cardio",
      text: inputs.level === "beginner" || jointFriendly
        ? `${cardioExercise.name}: 12-18 minutes steady pace. ${cardioExercise.instruction} ${hybridText}`
        : `${cardioExercise.name}: 10 rounds of 30 sec hard / 60 sec easy. ${cardioExercise.instruction} ${hybridText}`
    };
  }

  if (hasGoal(inputs, "athletic_body") || focus.toLowerCase().includes("cardio") || focus.toLowerCase().includes("conditioning")) {
    return {
      title: "Conditioning",
      text: `${cardioExercise.name}: ${inputs.minutes >= 45 ? "15-20" : "10-12"} minutes moderate effort. ${cardioExercise.instruction}`
    };
  }

  if (hasGoal(inputs, "general_fitness") && dayIndex % 2 === 1) {
    return {
      title: "Fitness finisher",
      text: `${cardioExercise.name}: 8 minutes easy-to-moderate effort. ${cardioExercise.instruction}`
    };
  }

  return null;
}

function getLowImpactCardio(inputs) {
  if (inputs.location === "gym" || inputs.equipment.includes("machines") || inputs.equipment.includes("full_gym")) {
    return { name: "Bike or Incline Walk", instruction: "Keep effort steady and avoid all-out sprints." };
  }

  if (inputs.equipment.includes("dumbbells") || inputs.equipment.includes("bands")) {
    return { name: "Step-up or March", instruction: "Use a controlled rhythm and avoid hard landings." };
  }

  return { name: "Fast March in Place", instruction: "Move arms hard, keep feet light, and breathe steadily." };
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
  const extra = hasGoal(inputs, "strength") || hasGoal(inputs, "muscle_gain")
    ? "Add slow breathing to bring heart rate down."
    : "Keep the pace calm and nasal breathing steady.";

  return `${minutes} min: hamstring stretch, quad stretch, chest opener, child pose, and deep breathing. ${extra}`;
}

function renderPlan(inputs, plan) {
  const bmi = inputs.weight / Math.pow(inputs.height / 100, 2);
  const goalsText = formatGoals(inputs.goals);
  const equipmentText = formatEquipment(inputs.equipment);

  lastInputs = inputs;
  lastPlan = plan;
  flashItems = flattenPlan(plan);
  currentFlashIndex = 0;

  planTitle.textContent = `${capitalize(inputs.level)} ${getPlanStyle(inputs)} plan`;
  planMeta.textContent = `${inputs.days} days/week - ${inputs.minutes} min/session`;

  summary.className = "summary";
  summary.innerHTML = `
    <div class="summary-item"><span>Goals</span><strong>${goalsText}</strong></div>
    <div class="summary-item"><span>BMI</span><strong>${bmi.toFixed(1)}</strong></div>
    <div class="summary-item"><span>Equipment</span><strong>${equipmentText}</strong></div>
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
            ${day.exercises.map(exercise => renderExercise(exercise)).join("")}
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

  renderFlashcard();
  updateDashboard();
  saveLastPlan();
}

function renderExercise(exercise) {
  return `
    <div class="exercise-row">
      <div>
        <div class="exercise-name">${exercise.name}</div>
        <div class="exercise-alt">Alternatives: ${exercise.alternatives.join(", ") || "same movement easier"}</div>
      </div>
      <div class="exercise-dose">${exercise.dose}</div>
      <div class="exercise-note">
        <p>${exercise.instruction}</p>
        <p><strong>Weight:</strong> ${exercise.weight}</p>
      </div>
    </div>
  `;
}

function flattenPlan(plan) {
  const items = [];

  plan.forEach(day => {
    day.exercises.forEach(exercise => {
      items.push({
        day: day.dayNumber,
        focus: day.focus,
        ...exercise
      });
    });
  });

  return items;
}

function renderFlashcard(direction = "next") {
  if (!flashItems.length) {
    flashProgress.textContent = "0/0";
    flashCard.innerHTML = "Generate a plan to use flashcards.";
    return;
  }

  const item = flashItems[currentFlashIndex];
  flashProgress.textContent = `${currentFlashIndex + 1}/${flashItems.length}`;
  flashCard.classList.remove("slide-next", "slide-prev");
  void flashCard.offsetWidth;
  flashCard.classList.add(direction === "prev" ? "slide-prev" : "slide-next");
  flashCard.innerHTML = `
    <p class="kicker">Day ${item.day} - ${item.focus}</p>
    <h3>${item.name}</h3>
    <div class="flash-dose">${item.dose}</div>
    <p>${item.instruction}</p>
    <p><strong>Weight:</strong> ${item.weight}</p>
    <p><strong>Alternatives:</strong> ${item.alternatives.join(", ") || "same movement easier"}</p>
  `;
}

function updateDashboard() {
  if (!lastInputs || !lastPlan.length) return;

  dashboardTitle.textContent = `${capitalize(lastInputs.level)} ${getPlanStyle(lastInputs)} plan`;
  dashboardText.textContent = `${formatGoals(lastInputs.goals)} plan for ${lastInputs.days} days per week at ${lastInputs.location}.`;
  dashboardStats.innerHTML = `
    <span>Goals: ${formatGoals(lastInputs.goals)}</span>
    <span>Days: ${lastInputs.days}</span>
    <span>Equipment: ${formatEquipment(lastInputs.equipment)}</span>
  `;
  dashboardPreview.innerHTML = lastPlan.slice(0, 3).map(day => `
    <div class="preview-row">
      <strong>Day ${day.dayNumber}</strong>
      <span>${day.focus} - ${day.exercises.length} exercises</span>
    </div>
  `).join("");
}

function saveLastPlan() {
  localStorage.setItem("fitplan_last", JSON.stringify({
    inputs: lastInputs,
    plan: lastPlan
  }));
}

function loadLastPlan() {
  const saved = localStorage.getItem("fitplan_last");
  if (!saved) return;

  try {
    const parsed = JSON.parse(saved);
    if (parsed.inputs && parsed.plan && Array.isArray(parsed.inputs.goals) && Array.isArray(parsed.inputs.equipment)) {
      lastInputs = parsed.inputs;
      lastPlan = parsed.plan;
      flashItems = flattenPlan(lastPlan);
      updateDashboard();
    }
  } catch (error) {
    localStorage.removeItem("fitplan_last");
  }
}

function getPlanStyle(inputs) {
  if (hasGoal(inputs, "fat_loss") && hasGoal(inputs, "muscle_gain")) return "hybrid recomposition";
  if (hasGoal(inputs, "strength") && hasGoal(inputs, "muscle_gain")) return "strength hypertrophy";
  if (hasGoal(inputs, "calisthenics_body")) return "calisthenics body";
  if (hasGoal(inputs, "athletic_body")) return "athletic performance";
  return formatGoals(inputs.goals);
}

function getLogicLabel(inputs) {
  if (hasGoal(inputs, "fat_loss") && hasGoal(inputs, "muscle_gain")) return "hybrid lifting + cardio";
  if (hasGoal(inputs, "calisthenics_body")) return "bodyweight skill + volume";
  if (inputs.level === "beginner") return "full body";
  if (inputs.level === "intermediate" && inputs.days <= 4) return "upper/lower";
  if (inputs.level === "intermediate") return "push/pull/legs";
  return "advanced volume";
}

function formatGoals(goals) {
  return goals.map(goal => goalLabels[goal]).join(" + ");
}

function formatEquipment(equipment) {
  return equipment.map(item => equipmentLabels[item]).join(", ");
}

function hasGoal(inputs, goal) {
  return inputs.goals.includes(goal);
}

function needsJointFriendly(inputs) {
  const bmi = inputs.weight / Math.pow(inputs.height / 100, 2);
  return inputs.age >= 45 || bmi >= 30;
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function setSection(sectionId) {
  document.querySelectorAll(".app-section").forEach(section => {
    section.classList.toggle("active-section", section.id === sectionId);
  });

  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.toggle("active", button.dataset.sectionTarget === sectionId);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setView(view) {
  currentView = view;
  document.querySelectorAll(".view-button").forEach(button => {
    button.classList.toggle("active", button.dataset.view === view);
  });

  weeklyPlan.classList.toggle("hidden", view !== "detailed");
  flashcardView.classList.toggle("hidden", view !== "flashcard");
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
  regenerateCount = 0;
  renderPlan(inputs, generatePlan(inputs));
  setView(currentView);
}

function handleRegenerate() {
  const inputs = lastInputs || readInputs();
  const error = validateInputs(inputs);

  if (error) {
    errorMessage.textContent = "Generate a valid plan first, then regenerate.";
    return;
  }

  errorMessage.textContent = "";
  regenerateCount += 1;
  renderPlan(inputs, generatePlan(inputs));
  setView(currentView);
}

document.querySelectorAll("[data-section-target]").forEach(item => {
  item.addEventListener("click", event => {
    event.preventDefault();
    setSection(item.dataset.sectionTarget);
  });
});

document.querySelectorAll(".view-button").forEach(button => {
  button.addEventListener("click", () => setView(button.dataset.view));
});

form.addEventListener("submit", handleGenerate);
regenerateBtn.addEventListener("click", handleRegenerate);

prevExerciseBtn.addEventListener("click", () => {
  if (!flashItems.length) return;
  currentFlashIndex = (currentFlashIndex - 1 + flashItems.length) % flashItems.length;
  renderFlashcard("prev");
});

nextExerciseBtn.addEventListener("click", () => {
  if (!flashItems.length) return;
  currentFlashIndex = (currentFlashIndex + 1) % flashItems.length;
  renderFlashcard("next");
});

loadLastPlan();
