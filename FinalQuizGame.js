// Final Quiz Game - Comprehensive Environmental Knowledge Test
class FinalQuizGame extends Phaser.Scene {
  constructor() {
    super({ key: 'FinalQuizGame' });
    this.score = 0;
    this.currentQuestion = 0;
    this.correctAnswers = 0;
    this.questions = [];
    this.timeLeft = 30;
    this.timer = null;
  }

  preload() {
    // Create placeholder assets
    this.load.image('quiz', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');
  }

  create() {
    // Background
    this.add.rectangle(400, 300, 800, 600, 0xF5F5DC);
    
    // Title
    this.add.text(400, 30, 'Environmental Knowledge Quiz', { 
      fontSize: '28px', 
      fill: '#000',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // Subtitle
    this.add.text(400, 65, 'Test your knowledge from all the games!', { 
      fontSize: '16px', 
      fill: '#666'
    }).setOrigin(0.5);

    // Score and progress display
    this.scoreText = this.add.text(16, 16, 'Score: 0', {
      fontSize: '20px',
      fill: '#000'
    });

    this.progressText = this.add.text(16, 40, 'Question: 1/15', {
      fontSize: '20px',
      fill: '#000'
    });

    // Timer display
    this.timerText = this.add.text(700, 16, 'Time: 30s', {
      fontSize: '20px',
      fill: '#FF0000',
      fontStyle: 'bold'
    });

    // Create questions database
    this.createQuestions();

    // Create answer buttons
    this.createAnswerButtons();

    // Start quiz
    this.presentQuestion();
    this.startTimer();
  }

  createQuestions() {
    this.questions = [
      // Waste Sorting Questions
      {
        question: "Which bin should a banana peel go in?",
        answers: ["Green (Organic)", "Blue (Recycling)", "Red (Hazardous)", "Regular Trash"],
        correct: 0,
        explanation: "Banana peels are organic waste that can be composted in the green bin.",
        topic: "Waste Sorting"
      },
      {
        question: "Where should batteries be disposed?",
        answers: ["Regular trash", "Recycling bin", "Hazardous waste", "Compost bin"],
        correct: 2,
        explanation: "Batteries contain toxic materials and must go to hazardous waste collection.",
        topic: "Waste Sorting"
      },
      
      // Composting Questions
      {
        question: "Which item CAN be composted?",
        answers: ["Meat scraps", "Coffee grounds", "Plastic bags", "Glass bottles"],
        correct: 1,
        explanation: "Coffee grounds are organic and add nitrogen to compost piles.",
        topic: "Composting"
      },
      {
        question: "What should NOT go in a compost bin?",
        answers: ["Apple cores", "Egg shells", "Dairy products", "Grass clippings"],
        correct: 2,
        explanation: "Dairy products can attract pests and create bad odors in compost.",
        topic: "Composting"
      },
      {
        question: "Why are egg shells good for compost?",
        answers: ["They add nitrogen", "They provide calcium", "They speed decomposition", "They prevent pests"],
        correct: 1,
        explanation: "Egg shells provide calcium to the soil when composted (crush them first!).",
        topic: "Composting"
      },

      // E-waste Questions
      {
        question: "What should you do with a working old smartphone?",
        answers: ["Throw in trash", "Donate or give away", "Put in recycling", "Bury it"],
        correct: 1,
        explanation: "Working electronics should be reused by donating to extend their life.",
        topic: "E-waste"
      },
      {
        question: "Why is e-waste dangerous in regular trash?",
        answers: ["It's too heavy", "Contains toxic materials", "Takes up space", "It's expensive"],
        correct: 1,
        explanation: "E-waste contains lead, mercury, and other toxic materials harmful to environment.",
        topic: "E-waste"
      },
      {
        question: "Where should old CRT televisions go?",
        answers: ["Regular recycling", "Special hazmat facility", "Donation center", "Regular trash"],
        correct: 1,
        explanation: "CRT TVs contain lead in the glass tube and need special hazardous waste handling.",
        topic: "E-waste"
      },

      // Three Rs Questions
      {
        question: "Which is the BEST option in the Three Rs hierarchy?",
        answers: ["Recycle", "Reuse", "Reduce", "All are equal"],
        correct: 2,
        explanation: "REDUCE is best because it prevents waste from being created in the first place.",
        topic: "Three Rs"
      },
      {
        question: "What's an example of REUSE?",
        answers: ["Buying less stuff", "Using glass jars for storage", "Putting bottles in recycling", "Throwing away"],
        correct: 1,
        explanation: "Using glass jars for storage gives them a second life before disposal.",
        topic: "Three Rs"
      },
      {
        question: "How can you REDUCE plastic waste when shopping?",
        answers: ["Recycle bags after", "Reuse old bags", "Bring reusable bags", "Use paper instead"],
        correct: 2,
        explanation: "Bringing reusable bags REDUCES the need for any disposable bags.",
        topic: "Three Rs"
      },

      // Plastic Pollution Questions
      {
        question: "How long does a plastic bottle take to decompose?",
        answers: ["1 year", "10 years", "50 years", "450 years"],
        correct: 3,
        explanation: "Plastic bottles take approximately 450 years to decompose naturally.",
        topic: "Plastic Pollution"
      },
      {
        question: "What happens to plastic bags in the ocean?",
        answers: ["They dissolve quickly", "Fish eat them thinking it's food", "They sink harmlessly", "They become coral"],
        correct: 1,
        explanation: "Marine animals often mistake plastic bags for jellyfish and eat them, causing harm.",
        topic: "Plastic Pollution"
      },

      // General Environmental Questions
      {
        question: "What is the main benefit of recycling?",
        answers: ["Makes money", "Saves energy and resources", "Creates jobs only", "Looks good"],
        correct: 1,
        explanation: "Recycling conserves natural resources and saves energy compared to making new products.",
        topic: "Environmental Impact"
      },
      {
        question: "Which action has the biggest environmental impact?",
        answers: ["Recycling everything", "Reducing consumption", "Buying eco-friendly products", "Cleaning up litter"],
        correct: 1,
        explanation: "Reducing overall consumption has the biggest impact by preventing resource use entirely.",
        topic: "Environmental Impact"
      }
    ];

    // Shuffle questions for variety
    this.questions = Phaser.Utils.Array.Shuffle(this.questions);
  }

  createAnswerButtons() {
    this.answerButtons = [];
    
    for (let i = 0; i < 4; i++) {
      const y = 350 + i * 60;
      
      const button = this.add.rectangle(400, y, 600, 50, 0xE8E8E8)
        .setInteractive()
        .on('pointerdown', () => this.selectAnswer(i))
        .on('pointerover', () => button.setFillStyle(0xD0D0D0))
        .on('pointerout', () => button.setFillStyle(0xE8E8E8));

      const buttonText = this.add.text(400, y, '', {
        fontSize: '16px',
        fill: '#000',
        align: 'center',
        wordWrap: { width: 580 }
      }).setOrigin(0.5);

      this.answerButtons.push({ button, text: buttonText });
    }
  }

  presentQuestion() {
    if (this.currentQuestion >= this.questions.length) {
      this.showFinalResults();
      return;
    }

    const question = this.questions[this.currentQuestion];
    
    // Reset timer
    this.timeLeft = 30;
    
    // Update progress
    this.progressText.setText(`Question: ${this.currentQuestion + 1}/${this.questions.length}`);

    // Clear previous question
    if (this.questionText) this.questionText.destroy();
    if (this.topicText) this.topicText.destroy();
    if (this.feedbackText) this.feedbackText.destroy();

    // Display question
    this.questionText = this.add.text(400, 150, question.question, {
      fontSize: '20px',
      fill: '#000',
      align: 'center',
      fontStyle: 'bold',
      wordWrap: { width: 700 }
    }).setOrigin(0.5);

    // Display topic
    this.topicText = this.add.text(400, 200, `Topic: ${question.topic}`, {
      fontSize: '14px',
      fill: '#666',
      align: 'center',
      fontStyle: 'italic'
    }).setOrigin(0.5);

    // Update answer buttons
    question.answers.forEach((answer, index) => {
      this.answerButtons[index].text.setText(`${String.fromCharCode(65 + index)}. ${answer}`);
      this.answerButtons[index].button.setFillStyle(0xE8E8E8);
      this.answerButtons[index].button.setInteractive();
    });

    // Add visual indicator
    this.add.rectangle(400, 250, 100, 80, this.getTopicColor(question.topic));
    this.add.text(400, 250, this.getTopicIcon(question.topic), {
      fontSize: '40px',
      fill: '#fff'
    }).setOrigin(0.5);
  }

  getTopicColor(topic) {
    const colors = {
      'Waste Sorting': 0x4169E1,
      'Composting': 0x228B22,
      'E-waste': 0x8B0000,
      'Three Rs': 0xFF8C00,
      'Plastic Pollution': 0x00CED1,
      'Environmental Impact': 0x9370DB
    };
    return colors[topic] || 0x808080;
  }

  getTopicIcon(topic) {
    const icons = {
      'Waste Sorting': '🗂️',
      'Composting': '🌱',
      'E-waste': '💻',
      'Three Rs': '♻️',
      'Plastic Pollution': '🌊',
      'Environmental Impact': '🌍'
    };
    return icons[topic] || '❓';
  }

  startTimer() {
    if (this.timer) {
      this.timer.destroy();
    }
    
    this.timer = this.time.addEvent({
      delay: 1000,
      callback: this.updateTimer,
      callbackScope: this,
      loop: true
    });
  }

  updateTimer() {
    this.timeLeft--;
    this.timerText.setText(`Time: ${this.timeLeft}s`);
    
    // Change color as time runs out
    if (this.timeLeft <= 10) {
      this.timerText.setFill('#FF0000');
    } else if (this.timeLeft <= 20) {
      this.timerText.setFill('#FF8C00');
    } else {
      this.timerText.setFill('#228B22');
    }

    if (this.timeLeft <= 0) {
      this.timeUp();
    }
  }

  timeUp() {
    // Auto-select wrong answer when time runs out
    this.selectAnswer(-1); // Invalid index represents time up
  }

  selectAnswer(answerIndex) {
    const question = this.questions[this.currentQuestion];
    let isCorrect = false;
    let points = 0;

    // Stop timer
    if (this.timer) {
      this.timer.destroy();
      this.timer = null;
    }

    // Disable all buttons
    this.answerButtons.forEach(btn => btn.button.disableInteractive());

    if (answerIndex === -1) {
      // Time up
      this.showFeedback("⏰ Time's up!", 0xFF0000, question.explanation);
    } else if (answerIndex === question.correct) {
      // Correct answer
      isCorrect = true;
      points = Math.max(5, this.timeLeft); // Bonus points for quick answers
      this.score += points;
      this.correctAnswers++;
      
      this.answerButtons[answerIndex].button.setFillStyle(0x90EE90);
      this.showFeedback(`✓ Correct! +${points} points`, 0x00FF00, question.explanation);
    } else {
      // Wrong answer
      points = -2;
      this.score += points;
      
      this.answerButtons[answerIndex].button.setFillStyle(0xFF6B6B);
      this.answerButtons[question.correct].button.setFillStyle(0x90EE90);
      this.showFeedback(`✗ Wrong! -2 points`, 0xFF0000, question.explanation);
    }

    this.scoreText.setText('Score: ' + this.score);

    // Move to next question after delay
    this.time.delayedCall(4000, () => {
      this.currentQuestion++;
      this.presentQuestion();
      if (this.currentQuestion < this.questions.length) {
        this.startTimer();
      }
    });
  }

  showFeedback(message, color, explanation) {
    // Clear previous feedback
    if (this.feedbackText) this.feedbackText.destroy();
    if (this.explanationText) this.explanationText.destroy();

    // Show result
    this.feedbackText = this.add.text(400, 300, message, {
      fontSize: '18px',
      fill: '#' + color.toString(16).padStart(6, '0'),
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // Show explanation
    this.explanationText = this.add.text(400, 580, explanation, {
      fontSize: '12px',
      fill: '#000',
      backgroundColor: '#FFFFFF',
      padding: { x: 10, y: 5 },
      align: 'center',
      wordWrap: { width: 750 }
    }).setOrigin(0.5);
  }

  showFinalResults() {
    // Stop timer if running
    if (this.timer) {
      this.timer.destroy();
    }

    // Clear everything
    this.children.each(child => child.destroy());

    // Background
    this.add.rectangle(400, 300, 800, 600, 0xF5F5DC);

    const percentage = Math.round((this.correctAnswers / this.questions.length) * 100);
    let grade, message, medalColor;

    if (percentage >= 90) {
      grade = "🏆 Environmental Expert";
      message = "Outstanding! You've mastered environmental knowledge!";
      medalColor = 0xFFD700;
    } else if (percentage >= 75) {
      grade = "🥈 Eco Champion";
      message = "Excellent! You have strong environmental awareness!";
      medalColor = 0xC0C0C0;
    } else if (percentage >= 60) {
      grade = "🥉 Green Guardian";
      message = "Good job! You understand environmental basics well.";
      medalColor = 0xCD7F32;
    } else if (percentage >= 45) {
      grade = "🌱 Eco Student";
      message = "Nice effort! Keep learning about environmental issues.";
      medalColor = 0x90EE90;
    } else {
      grade = "🌍 Earth Friend";
      message = "Thanks for caring about the environment! Practice more to improve.";
      medalColor = 0x87CEEB;
    }

    // Medal background
    this.add.rectangle(400, 150, 120, 120, medalColor);
    
    // Results
    this.add.text(400, 80, 'Quiz Complete!', {
      fontSize: '32px',
      fill: '#000',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.add.text(400, 150, grade.split(' ')[0], {
      fontSize: '40px',
      fill: '#fff'
    }).setOrigin(0.5);

    this.add.text(400, 220, grade.split(' ').slice(1).join(' '), {
      fontSize: '24px',
      fill: '#000',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.add.text(400, 260, `Final Score: ${this.score}`, {
      fontSize: '20px',
      fill: '#000'
    }).setOrigin(0.5);

    this.add.text(400, 290, `Correct Answers: ${this.correctAnswers}/${this.questions.length} (${percentage}%)`, {
      fontSize: '18px',
      fill: '#000'
    }).setOrigin(0.5);

    this.add.text(400, 330, message, {
      fontSize: '16px',
      fill: '#000',
      align: 'center',
      wordWrap: { width: 600 }
    }).setOrigin(0.5);

    // Knowledge areas breakdown
    this.add.text(400, 380, 'Keep practicing all the environmental games to improve!', {
      fontSize: '14px',
      fill: '#228B22',
      fontStyle: 'italic'
    }).setOrigin(0.5);

    // Achievement message
    if (percentage >= 75) {
      this.add.text(400, 410, '🎉 You\'re ready to help save the planet! 🎉', {
        fontSize: '16px',
        fill: '#FF8C00',
        fontStyle: 'bold'
      }).setOrigin(0.5);
    }

    // Buttons
    const restartBtn = this.add.rectangle(300, 480, 150, 40, 0x32CD32)
      .setInteractive()
      .on('pointerdown', () => this.scene.restart());

    this.add.text(300, 480, 'Retake Quiz', {
      fontSize: '16px',
      fill: '#fff'
    }).setOrigin(0.5);

    const menuBtn = this.add.rectangle(500, 480, 150, 40, 0x4169E1)
      .setInteractive()
      .on('pointerdown', () => window.location.href = 'index.html');

    this.add.text(500, 480, 'Back to Menu', {
      fontSize: '16px',
      fill: '#fff'
    }).setOrigin(0.5);

    // Social sharing message
    this.add.text(400, 540, `Share your score: "I scored ${this.score} points on the Environmental Quiz!"`, {
      fontSize: '12px',
      fill: '#666',
      align: 'center'
    }).setOrigin(0.5);
  }
}

// Game configuration
const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'game-container',
  backgroundColor: '#F5F5DC',
  scene: FinalQuizGame,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  }
};

// Start the game
const game = new Phaser.Game(config);