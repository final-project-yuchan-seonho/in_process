import { driver } from "driver.js";
import "driver.js/dist/driver.css";

export const ShowTutorial = (style) => {
    const done = localStorage.getItem("tutorial");
    if (done) return;

    localStorage.setItem("tutorial", "true");

    const tutorial = driver({
        showProgress: true,
        allowClose: true,
        smoothScroll: true,
        allowKeyboardControl: true,
        overlayColor: "rgba(255,255,255,0.12)",
        steps: [
            {
                element: `.${style.score}`,
                popover: {
                    title: "Score",
                    description: "Correct matches increase your score. Mistakes reduce it. Stay focused."
                }
            },
            {
                element: `.${style.time}`,
                popover: {
                    title: "Time",
                    description: "Your time is recorded. Finish faster to achieve a better performance rating."
                }
            },
            {
                element: `.${style.btn}`,
                popover: {
                    title: "Restart",
                    description: "Restart the round anytime to reshuffle the board and try a new approach."
                }
            }
        ]
    });

    setTimeout(() => tutorial.drive(), 800);
};
