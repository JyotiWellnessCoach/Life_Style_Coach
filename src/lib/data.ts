export interface Program {
  icon: string;
  title: string;
  duration: string;
  level: string;
  desc: string;
  tags: string[];
  image: string;
  alt: string;
}

export interface DietPlan {
  icon: string;
  title: string;
  desc: string;
  foods: string[];
  goal: string;
  image: string;
}

export interface Exercise {
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  muscle: string;
  icon: string;
  image: string;
  steps: string[];
}

export const unsplash = (id: string, w = 800, h = 450, q = 80) =>
  `https://images.unsplash.com/${id}?w=${w}&h=${h}&auto=format&q=${q}&fit=crop`;

export const pexels = (id: number, w = 800, h = 450) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=${h}&w=${w}`;

export const programs: Program[] = [
  {
    icon: "🏋️‍♀️",
    title: "Women's Strength & Tone",
    duration: "8 Weeks",
    level: "Beginner–Intermediate",
    desc: "Build lean muscle and improve posture through progressive resistance training. No gym needed.",
    tags: ["Strength", "Toning", "Full Body"],
    image: pexels(4587376),
    alt: "Woman performing strength training with dumbbells at home",
  },
  {
    icon: "🔥",
    title: "Fat Loss Accelerator",
    duration: "12 Weeks",
    level: "All Levels",
    desc: "A combination of HIIT, cardio, and strength to maximize fat loss while preserving muscle.",
    tags: ["Fat Loss", "HIIT", "Cardio"],
    image: pexels(7674485),
    alt: "Determined woman during an intense fat-loss workout",
  },
  {
    icon: "🧘‍♀️",
    title: "Yoga & Mindfulness",
    duration: "6 Weeks",
    level: "Beginner",
    desc: "Reduce stress, improve flexibility and build a calm, focused mind through guided yoga sessions.",
    tags: ["Yoga", "Flexibility", "Mental Wellness"],
    image: pexels(5928626),
    alt: "Woman practising yoga on the beach at sunset",
  },
  {
    icon: "💪",
    title: "Post-Pregnancy Fitness",
    duration: "10 Weeks",
    level: "Beginner",
    desc: "Safe, effective recovery program to rebuild core strength and energy after childbirth.",
    tags: ["Recovery", "Core", "Postnatal"],
    image: pexels(7055717),
    alt: "Woman doing gentle post-pregnancy exercises at home",
  },
  {
    icon: "🏃‍♀️",
    title: "Cardio Blast",
    duration: "4 Weeks",
    level: "Intermediate",
    desc: "Daily 30-minute cardio routines to boost stamina, heart health, and calorie burn.",
    tags: ["Cardio", "Endurance", "Energy"],
    image: unsplash("photo-1571008887538-b36bb32f4571"),
    alt: "Runner mid-stride during a cardio session",
  },
  {
    icon: "🌟",
    title: "Total Wellness (30+)",
    duration: "16 Weeks",
    level: "All Levels",
    desc: "Our flagship program for women 30+ covering fitness, nutrition, sleep, and hormonal health.",
    tags: ["Holistic", "Nutrition", "Hormonal Health"],
    image: unsplash("photo-1506126613408-eca07ce68773"),
    alt: "Woman embracing holistic wellness outdoors at golden hour",
  },
];

export const dietPlans: DietPlan[] = [
  {
    icon: "🥗",
    title: "Balanced Nutrition",
    desc: "A well-rounded plan covering all macros — proteins, carbs, and healthy fats — for sustained energy.",
    foods: ["Brown Rice", "Dal", "Vegetables", "Fruits", "Dairy"],
    goal: "Maintenance & Energy",
    image: unsplash("photo-1490645935967-10de6ba17061", 600, 400),
  },
  {
    icon: "🍗",
    title: "High Protein Plan",
    desc: "Muscle-building diet with high protein intake to support strength training and toning goals.",
    foods: ["Eggs", "Paneer", "Chicken", "Greek Yogurt", "Legumes"],
    goal: "Muscle Building",
    image: unsplash("photo-1604908176997-125f25cc6f3d", 600, 400),
  },
  {
    icon: "🥑",
    title: "Low Carb Plan",
    desc: "Reduce carb intake while increasing healthy fats to promote fat burning and mental clarity.",
    foods: ["Avocado", "Nuts", "Seeds", "Leafy Greens", "Olive Oil"],
    goal: "Fat Loss",
    image: unsplash("photo-1528825871115-3581a5387919", 600, 400),
  },
  {
    icon: "🌱",
    title: "Vegetarian Plan",
    desc: "Fully plant-based nutrition that meets all your dietary needs without compromising on taste.",
    foods: ["Tofu", "Lentils", "Quinoa", "Chickpeas", "Sprouts"],
    goal: "Holistic Health",
    image: unsplash("photo-1512621776951-a57141f2eefd", 600, 400),
  },
];

export const exercises: Exercise[] = [
  {
    title: "Bodyweight Squats",
    level: "Beginner",
    duration: "3 sets × 15 reps",
    muscle: "Legs & Glutes",
    icon: "🦵",
    image: pexels(8173430),
    steps: [
      "Stand feet shoulder-width apart",
      "Lower down as if sitting in a chair",
      "Keep chest up and knees over toes",
      "Push through heels to stand",
    ],
  },
  {
    title: "Push-Ups",
    level: "Beginner",
    duration: "3 sets × 10 reps",
    muscle: "Chest & Arms",
    icon: "💪",
    image: pexels(6443535),
    steps: [
      "Start in a high plank position",
      "Lower chest to the floor",
      "Keep core tight throughout",
      "Push back up to start",
    ],
  },
  {
    title: "Plank Hold",
    level: "Beginner",
    duration: "3 sets × 30 sec",
    muscle: "Core",
    icon: "🧘",
    image: pexels(9376270),
    steps: [
      "Forearms on floor, elbows under shoulders",
      "Body in a straight line",
      "Engage your core and glutes",
      "Hold and breathe steadily",
    ],
  },
  {
    title: "Jumping Jacks",
    level: "Beginner",
    duration: "3 sets × 1 min",
    muscle: "Full Body Cardio",
    icon: "⚡",
    image: pexels(6339345),
    steps: [
      "Start with feet together, arms at sides",
      "Jump and spread legs wide",
      "Raise arms overhead simultaneously",
      "Jump back to starting position",
    ],
  },
  {
    title: "Lunges",
    level: "Intermediate",
    duration: "3 sets × 12 each leg",
    muscle: "Legs & Core",
    icon: "🏃",
    image: pexels(8846362),
    steps: [
      "Stand tall, hands on hips",
      "Step forward with one leg",
      "Lower back knee toward the floor",
      "Push off front heel to return",
    ],
  },
  {
    title: "Glute Bridges",
    level: "Beginner",
    duration: "3 sets × 15 reps",
    muscle: "Glutes & Hamstrings",
    icon: "🍑",
    image: pexels(4587402),
    steps: [
      "Lie on back, knees bent, feet flat",
      "Drive through heels to lift hips",
      "Squeeze glutes at the top",
      "Lower slowly back down",
    ],
  },
  {
    title: "Burpees",
    level: "Advanced",
    duration: "3 sets × 8 reps",
    muscle: "Full Body",
    icon: "🔥",
    image: pexels(4775202),
    steps: [
      "Start standing, drop to squat",
      "Jump feet back to plank",
      "Do a push-up",
      "Jump feet forward and leap up",
    ],
  },
  {
    title: "Mountain Climbers",
    level: "Intermediate",
    duration: "3 sets × 30 sec",
    muscle: "Core & Cardio",
    icon: "🏔️",
    image: pexels(30246179),
    steps: [
      "Start in a high plank",
      "Drive one knee toward chest",
      "Quickly alternate legs",
      "Keep hips level throughout",
    ],
  },
  {
    title: "Tricep Dips (Chair)",
    level: "Intermediate",
    duration: "3 sets × 12 reps",
    muscle: "Triceps",
    icon: "🪑",
    image: pexels(8567596),
    steps: [
      "Sit on edge of sturdy chair",
      "Hands grip edge beside hips",
      "Slide off and lower body down",
      "Push back up using arms",
    ],
  },
];

export const benefits = [
  {
    icon: "🏋️",
    title: "Expert Guidance",
    desc: "Certified wellness coaching tailored to your body and goals.",
    image: pexels(6496085, 600, 400),
  },
  {
    icon: "🥗",
    title: "Nutrition Plans",
    desc: "Science-backed diet plans that fuel your transformation.",
    image: unsplash("photo-1512621776951-a57141f2eefd", 600, 400),
  },
  {
    icon: "🧘",
    title: "Mind & Body",
    desc: "Holistic approach combining fitness, mindfulness, and recovery.",
    image: pexels(13849282, 600, 400),
  },
  {
    icon: "🏠",
    title: "Train Anywhere",
    desc: "Effective home workouts — no gym membership needed.",
    image: pexels(36626647, 600, 400),
  },
];

export const testimonials = [
  {
    name: "Priya S.",
    role: "Working Professional",
    text: "Jyoti's program changed my life. I lost 12 kg in 3 months and feel stronger than ever!",
    image: unsplash("photo-1573496359142-b8d87734a5a2", 200, 200),
  },
  {
    name: "Anita M.",
    role: "Homemaker",
    text: "The home exercise routines are so practical. I can fit them into my busy schedule easily.",
    image: unsplash("photo-1544005313-94ddf0286df2", 200, 200),
  },
  {
    name: "Ritu K.",
    role: "Student",
    text: "The diet plans are delicious and easy to follow. No more crash diets for me!",
    image: unsplash("photo-1534528741775-53994a69daeb", 200, 200),
  },
  {
    name: "Sunita D.",
    role: "Entrepreneur",
    text: "Best investment in my health. Jyoti is supportive, knowledgeable, and motivating.",
    image: unsplash("photo-1580489944761-15a19d654956", 200, 200),
  },
];
