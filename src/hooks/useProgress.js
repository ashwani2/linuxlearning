import { useState, useEffect } from "react";

export default function useProgress() {
  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("progress"));
      return saved && saved.completed && typeof saved.xp === "number"
        ? saved
        : { xp: 0, completed: [] };
    } catch {
      return { xp: 0, completed: [] };
    }
  });

  const [toast, setToast] = useState(null); // for notifications

  useEffect(() => {
    localStorage.setItem("progress", JSON.stringify(completedLessons));
  }, [completedLessons]);

  const completeLesson = (lessonId, xp) => {
    if (!completedLessons.completed.includes(lessonId)) {
      setCompletedLessons((prev) => {
        const newProgress = {
          xp: prev.xp + xp,
          completed: [...prev.completed, lessonId],
        };
        return newProgress;
      });

      // show toast notification
      setToast(`🎉 You earned ${xp} XP!`);
      setTimeout(() => setToast(null), 3000); // hide after 3 seconds
    }
  };

  return { completed: completedLessons, completeLesson, toast };
}
