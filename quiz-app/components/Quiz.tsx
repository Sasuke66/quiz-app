"use client";

import { useState } from "react";
import { questions } from "@/data/questions";

export default function Quiz() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState<(number | null)[]>(
        Array(questions.length).fill(null)
    );
    const [isFinished, setIsFinished] = useState(false);

    const currentQuestion = questions[currentIndex];
    const selectedOption = answers[currentIndex];

    const score = answers.reduce<number>((total, answer, index) => {
        if (answer === questions[index].correctAnswerIndex) {
            return total + 1;
        }
        return total;
    }, 0);

    const answeredCount = answers.filter((a) => a !== null).length;

    const handleOptionClick = (optionIndex: number) => {
        if (selectedOption !== null) return;

        const updatedAnswers = [...answers];
        updatedAnswers[currentIndex] = optionIndex;
        setAnswers(updatedAnswers);
    };

    const handleNext = () => {
        if (currentIndex + 1 < questions.length) {
            setCurrentIndex((prev) => prev + 1);
        } else {
            setIsFinished(true);
        }
    };

    const handlePrevious = () => {
        if (currentIndex > 0) {
            setCurrentIndex((prev) => prev - 1);
        }
    };

    const handleRestart = () => {
        setCurrentIndex(0);
        setAnswers(Array(questions.length).fill(null));
        setIsFinished(false);
    };

    if (isFinished) {
        return (
            <div className="max-w-md mx-auto p-6 bg-pink-300 rounded-2xl shadow-lg shadow-gray-200 border border-pink-400 text-center">
                <h2 className="text-2xl font-bold mb-4 text-pink-900">Quiz Complete!</h2>
                <p className="text-lg mb-6 text-pink-900">
                    You scored <span className="font-semibold">{score}</span> out of{" "}
                    {questions.length}
                </p>
                <button
                    onClick={handleRestart}
                    className="px-6 py-2 bg-pink-500 border border-pink-600 text-white rounded-lg hover:bg-pink-600 transition"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-md mx-auto p-6 bg-pink-100 rounded-2xl shadow-lg border border-pink-200">
            <p className="text-sm text-pink-500 text-center mb-2">
                Question {currentIndex + 1} of {questions.length}
                <span className="text-pink-400"> · {answeredCount} answered</span>
            </p>
            <h2 className="text-xl font-bold text-pink-600 mb-6 text-center">
                {currentQuestion.question}
            </h2>

            <div className="flex flex-col gap-3">
                {currentQuestion.options.map((option, index) => {
                    const isSelected = selectedOption === index;
                    const isCorrect = index === currentQuestion.correctAnswerIndex;

                    let styles = "border-pink-300 text-pink-700 hover:bg-pink-50";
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

            <div className="mt-6 flex justify-between gap-4">
                <button
                    onClick={handlePrevious}
                    disabled={currentIndex === 0}
                    className="w-full py-2 bg-pink-400 text-white rounded-lg hover:bg-pink-500 transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    Previous Question
                </button>
                <button
                    onClick={handleNext}
                    disabled={selectedOption === null}
                    className="w-full py-2 bg-pink-400 text-white rounded-lg hover:bg-pink-500 transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    {currentIndex + 1 === questions.length ? "See Results" : "Next Question"}
                </button>
            </div>
        </div>
    );
}