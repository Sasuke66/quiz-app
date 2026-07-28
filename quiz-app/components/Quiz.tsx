"use client";

import { useState } from "react";
import { questions } from "@/data/questions";

export default function Quiz() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false);

    const currentQuestion = questions[currentIndex];

    const handleOptionClick = (optionIndex: number) => {
        if (selectedOption !== null) return;

        setSelectedOption(optionIndex);

        if (optionIndex === currentQuestion.correctAnswerIndex) {
            setScore((prev) => prev + 1);
        }
    };

    const handleNext = () => {
        if (currentIndex + 1 < questions.length) {
            setCurrentIndex((prev) => prev + 1);
            setSelectedOption(null);
        } else {
            setIsFinished(true);
        }
    };

    const handlePrevious = () => {
        if (currentIndex > 0) {
            setCurrentIndex((prev) => prev - 1);
            setSelectedOption(null);
        }
    };

    const handleRestart = () => {
        setCurrentIndex(0);
        setSelectedOption(null);
        setScore(0);
        setIsFinished(false);
    };

    if (isFinished) {
        return (
            <div className="max-w-md mx-auto mt-20 p-6 bg-pink-300 rounded-2xl shadow-md text-center">
                <h2 className="text-2xl font-bold mb-4">Quiz Complete!</h2>
                <p className="text-lg mb-6">
                    You scored <span className="font-semibold">{score}</span> out of{" "}
                    {questions.length}
                </p>
                <button
                    onClick={handleRestart}
                    className="px-6 py-2 bg-pink-400 text-pink rounded-lg hover:bg-blue-700 transition"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-md mx-auto mt-20 p-6 bg-pink rounded-2xl shadow-md shadow-pink-200 text-center">
            <p className="text-sm text-pink-400 mb-2">
                Question {currentIndex + 1} of {questions.length}
            </p>
            <h2 className="text-xl font-semibold text-pink-300 mb-6">{currentQuestion.question}</h2>

            <div className="flex flex-col text-pink-300 gap-3">
                {currentQuestion.options.map((option, index) => {
                    const isSelected = selectedOption === index;
                    const isCorrect = index === currentQuestion.correctAnswerIndex;

                    let styles = "border-pink-300 hover:bg-gray-50";
                    if (selectedOption !== null) {
                        if (isCorrect) {
                            styles = "border-green-500 bg-green-50 text-green-700";
                        } else if (isSelected && !isCorrect) {
                            styles = "border-red-500 bg-red-50 text-red-700";
                        }
                    }

                    return (
                        <button
                            key={index}
                            onClick={() => handleOptionClick(index)}
                            disabled={selectedOption !== null}
                            className={`border rounded-lg px-4 py-3 text-left transition ${styles}`}
                        >
                            {option}
                        </button>
                    );
                })}
            </div>

            {selectedOption !== null && (
                <div className="mt-6 flex justify-between gap-4">
                    <button
                        onClick={handlePrevious}
                        disabled={currentIndex === 0}
                        className="mt-6 w-full py-2 bg-pink-400 text-pink rounded-lg hover:bg-pink-700 transition position: relative; left: 1; right: 0; margin: auto;"
                    >
                        Previous Question
                    </button>
                    <button
                        onClick={handleNext}
                        disabled={currentIndex + 1 === questions.length && selectedOption === null}
                        className="mt-6 w-full py-2 bg-pink-400 text-pink rounded-lg hover:bg-pink-700 transition position: relative; left: 0; right: 1; margin: auto;"
                    >
                        {currentIndex + 1 === questions.length ? "See Results" : "Next Question"}
                    </button>
                </div>
            )}
        </div>
    );
}