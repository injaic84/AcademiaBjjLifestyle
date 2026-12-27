import { img } from "./images";

export const CLASS_HERO = [
  { title: "Beginners class", src: img("manchester/Aleandro.jpg") },
  { title: "Advanced class", src: img("manchester/ManOsv.jpg") },
  { title: "Kids class", src: img("Kids/AntSparring.jpg") },
];

export const CLASS_INFO = [
  {
    name: "Beginners",
    description: "This class is designed for those new to Brazilian Jiu-Jitsu. It focuses on fundamental techniques, basic positions, and essential submissions. The curriculum is structured to build a strong foundation in BJJ, ensuring that students develop proper form and understanding of the art.",
    instructor: "Professor Lucio Sergio & Coach Paulo Diogo",
    timetable: { Monday: ["6:00 PM - 7:30 PM"], Tuesday: ["10:00 AM - 11:30 AM", "6:00 PM - 7:30 PM"], Wednesday: ["6:00 PM - 7:30 PM"], Thursday: ["10:00 AM - 11:30 AM", "6:00 PM - 7:30 PM"], Saturday: ["11:00 AM - 12:30 PM"] },
  },
  {
    name: "Advanced",
    description: "This class is for students who have a solid understanding of BJJ fundamentals and are ready to advance their skills. It covers more complex techniques, sparring scenarios, and competitive strategies.",
    instructor: "Professor Lucio Sergio",
    timetable: { Monday: ["6:00 PM - 7:30 PM"], Tuesday: ["10:00 AM - 11:30 AM", "6:00 PM - 7:30 PM"], Wednesday: ["6:00 PM - 7:30 PM"], Thursday: ["10:00 AM - 11:30 AM", "6:00 PM - 7:30 PM"], Saturday: ["11:00 AM - 12:30 PM"] },
  },
  {
    name: "Kids",
    description: "This class is tailored for young practitioners, focusing on fun, safe, and engaging activities that promote physical development and a love for the sport.",
    instructor: "Professor Lucio Sergio & Coach Paulo Diogo",
    // TODO: confirm Saturday end time
    timetable: { Tuesday: ["5:00 PM - 6:00 PM"], Thursday: ["5:00 PM - 6:00 PM"], Saturday: ["10:00 AM - 11:00 PM"] },
  },
  {
    name: "Ladies",
    description: "This class is designed specifically for women, providing a supportive and empowering environment to learn BJJ. It focuses on techniques and strategies that cater to the unique needs of female practitioners.",
    instructor: "Professor Lucio Sergio & Coach Paulo Diogo",
    // TODO: confirm Saturday end time
    timetable: { Friday: ["5:00 PM - 6:00 PM"], Saturday: ["09:00 AM - 10:00 PM"] },
  },
  {
    name: "Sparring",
    description: "This class is focused on live sparring sessions, allowing students to apply techniques in a controlled environment. It emphasizes practical application, timing, and strategy.",
    instructor: "Professor Lucio Sergio",
    timetable: { Tuesday: ["4:00 PM - 5:00 PM"], Thursday: ["4:00 PM - 5:00 PM"] },
  },
];
