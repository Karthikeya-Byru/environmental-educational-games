// Three Rs Game - Reduce, Reuse, Recycle Education Game
class ThreeRsGame extends Phaser.Scene {
  constructor() {
    super({ key: 'ThreeRsGame' });
    this.score = 0;
    this.currentScenario = 0;
    this.correctAnswers = 0;
    this.scenarios = [];
  }

  preload() {
    // Create placeholder assets
    this.load.image('item', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');
  }

  create() {
    // Background
    this.add.rectangle(400, 300, 800, 600, 0xF0F8FF);
    
    // Title
    this.add.text(400, 30, 'The Three Rs Game', { 
      fontSize: '32px', 
      fill: '#000',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // Subtitle
    this.add.text(400, 70, 'Reduce • Reuse • Recycle', { 
      fontSize: '20px', 
      fill: '#4169E1',
      fontStyle: 'italic'
    }).setOrigin(0.5);

    // Instructions
    this.add.text(400, 100, 'Choose the BEST environmental option for each scenario!', { 
      fontSize: '16px', 
      fill: '#000'
    }).setOrigin(0.5);

    // Score display
    this.scoreText = this.add.text(16, 16, 'Score: 0', {
      fontSize: '20px',
      fill: '#000'
    });

    this.progressText = this.add.text(16, 40, 'Question: 1/10', {
      fontSize: '20px',
      fill: '#000'
    });

    // Create the Three Rs explanation
    this.createThreeRsExplanation();

    // Create scenarios
    this.createScenarios();

    // Create answer buttons
    this.createAnswerButtons();

    // Start first scenario
    this.presentScenario();
  }

  createThreeRsExplanation() {
    // Three Rs hierarchy explanation
    const explanationY = 140;
    
    // Reduce (Priority 1)
    this.add.rectangle(150, explanationY, 140, 60, 0x228B22);
    this.add.text(150, explanationY, 'REDUCE\n(Best)', {
      fontSize: '14px',
      fill: '#fff',
      align: 'center',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // Reuse (Priority 2)
    this.add.rectangle(400, explanationY, 140, 60, 0xFF8C00);
    this.add.text(400, explanationY, 'REUSE\n(Good)', {
      fontSize: '14px',
      fill: '#fff',
      align: 'center',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // Recycle (Priority 3)
    this.add.rectangle(650, explanationY, 140, 60, 0x4169E1);
    this.add.text(650, explanationY, 'RECYCLE\n(Better than trash)', {
      fontSize: '14px',
      fill: '#fff',
      align: 'center',
      fontStyle: 'bold'
    }).setOrigin(0.5);
  }

  createScenarios() {
    this.scenarios = [
      {
        scenario: "You have a plastic water bottle",
        item: "Plastic Water Bottle",
        color: 0x87CEEB,
        options: [
          { text: "Buy a reusable water bottle instead", action: "reduce", points: 15, explanation: "REDUCE is best! Avoiding single-use bottles prevents waste at the source." },
          { text: "Use it as a plant pot", action: "reuse", points: 10, explanation: "Good! REUSE extends the item's life before disposal." },
          { text: "Put it in recycling bin", action: "recycle", points: 5, explanation: "OK, but REDUCE or REUSE would be better choices." },
          { text: "Throw it in trash", action: "trash", points: -5, explanation: "Wrong! This wastes resources and harms the environment." }
        ]
      },
      {
        scenario: "You have old newspapers",
        item: "Old Newspapers",
        color: 0xD3D3D3,
        options: [
          { text: "Use digital news instead", action: "reduce", points: 15, explanation: "Perfect! REDUCE by going digital prevents paper waste." },
          { text: "Use as gift wrapping", action: "reuse", points: 10, explanation: "Creative REUSE! Gives the paper a second life." },
          { text: "Put in paper recycling", action: "recycle", points: 5, explanation: "Good, but REUSE would be even better." },
          { text: "Burn in fireplace", action: "trash", points: -5, explanation: "Not ideal - burning releases harmful chemicals." }
        ]
      },
      {
        scenario: "Your smartphone is getting old but still works",
        item: "Old Smartphone",
        color: 0x000000,
        options: [
          { text: "Keep using it longer", action: "reduce", points: 15, explanation: "Excellent! REDUCE by extending its life prevents new manufacturing." },
          { text: "Give it to a family member", action: "reuse", points: 10, explanation: "Great REUSE! Someone else can benefit from it." },
          { text: "Trade it in for recycling", action: "recycle", points: 5, explanation: "OK, but it could still be useful to someone." },
          { text: "Throw it away", action: "trash", points: -10, explanation: "Never! E-waste contains toxic materials." }
        ]
      },
      {
        scenario: "You have empty glass jars from food",
        item: "Glass Jars",
        color: 0x98FB98,
        options: [
          { text: "Buy products with less packaging", action: "reduce", points: 15, explanation: "Smart! REDUCE packaging waste at the source." },
          { text: "Use jars for food storage", action: "reuse", points: 10, explanation: "Perfect REUSE! Glass jars make great containers." },
          { text: "Put in glass recycling", action: "recycle", points: 5, explanation: "Good, but REUSE would get more value from them." },
          { text: "Put in regular trash", action: "trash", points: -5, explanation: "Wasteful! Glass is 100% recyclable." }
        ]
      },
      {
        scenario: "You need bags for shopping",
        item: "Shopping Bags",
        color: 0xDDA0DD,
        options: [
          { text: "Bring reusable bags from home", action: "reduce", points: 15, explanation: "Best choice! REDUCE by avoiding disposable bags entirely." },
          { text: "Reuse old plastic bags", action: "reuse", points: 10, explanation: "Good REUSE! Better than getting new ones." },
          { text: "Use paper bags and recycle them", action: "recycle", points: 5, explanation: "Better than plastic, but reusable is best." },
          { text: "Take new plastic bags each time", action: "trash", points: -5, explanation: "Creates unnecessary waste!" }
        ]
      },
      {
        scenario: "Your computer is running slowly",
        item: "Slow Computer",
        color: 0x708090,
        options: [
          { text: "Clean it up and add more RAM", action: "reduce", points: 15, explanation: "Excellent! REDUCE by extending its useful life." },
          { text: "Give it to someone for basic tasks", action: "reuse", points: 10, explanation: "Good REUSE! Not everyone needs the latest tech." },
          { text: "Recycle it and buy new", action: "recycle", points: 5, explanation: "Sometimes necessary, but try upgrading first." },
          { text: "Put it in regular trash", action: "trash", points: -10, explanation: "Terrible! E-waste is toxic and illegal in many places." }
        ]
      },
      {
        scenario: "You have torn clothing",
        item: "Torn Clothes",
        color: 0xDC143C,
        options: [
          { text: "Buy higher quality clothes that last longer", action: "reduce", points: 15, explanation: "Smart REDUCE strategy! Quality items last longer." },
          { text: "Repair or repurpose as cleaning rags", action: "reuse", points: 10, explanation: "Great REUSE! Mending and repurposing extends life." },
          { text: "Donate to textile recycling", action: "recycle", points: 5, explanation: "Good option when repair isn't possible." },
          { text: "Throw in regular trash", action: "trash", points: -5, explanation: "Wasteful! Textiles can often be recycled or repurposed." }
        ]
      },
      {
        scenario: "You want to print documents",
        item: "Document Printing",
        color: 0xFFFFFF,
        options: [
          { text: "Read digitally on screen instead", action: "reduce", points: 15, explanation: "Perfect REDUCE! Digital viewing saves paper and ink." },
          { text: "Print on both sides of used paper", action: "reuse", points: 10, explanation: "Smart REUSE! Maximizes paper value." },
          { text: "Print new and recycle when done", action: "recycle", points: 5, explanation: "OK, but digital would be better." },
          { text: "Print single-sided on new paper", action: "trash", points: -5, explanation: "Wasteful! Uses more resources than necessary." }
        ]
      },
      {
        scenario: "Your food has expired",
        item: "Expired Food",
        color: 0x8B4513,
        options: [
          { text: "Plan meals better to avoid waste", action: "reduce", points: 15, explanation: "Excellent! REDUCE food waste through better planning." },
          { text: "Compost the organic waste", action: "reuse", points: 10, explanation: "Good REUSE! Composting returns nutrients to soil." },
          { text: "Check if municipality accepts food waste", action: "recycle", points: 5, explanation: "Some cities have food waste programs." },
          { text: "Put in regular garbage", action: "trash", points: -5, explanation: "Creates methane in landfills - very harmful!" }
        ]
      },
      {
        scenario: "You need furniture for your home",
        item: "Furniture",
        color: 0x8B4513,
        options: [
          { text: "Buy multi-functional, durable pieces", action: "reduce", points: 15, explanation: "Smart REDUCE! Quality pieces last longer and serve multiple purposes." },
          { text: "Check thrift stores and classifieds", action: "reuse", points: 10, explanation: "Excellent REUSE! Give existing furniture new life." },
          { text: "Buy new with take-back programs", action: "recycle", points: 5, explanation: "Good option when buying new is necessary." },
          { text: "Buy cheap furniture to replace often", action: "trash", points: -10, explanation: "Very wasteful! Creates continuous disposal problems." }
        ]
      }
    ];
  }

  createAnswerButtons() {
    this.answerButtons = [];
    const buttonY = 450;
    const buttonSpacing = 180;
    const startX = 100;

    for (let i = 0; i < 4; i++) {
      const button = this.add.rectangle(startX + i * buttonSpacing, buttonY, 160, 80, 0xE0E0E0)
        .setInteractive()
        .on('pointerdown', () => this.selectAnswer(i))
        .on('pointerover', () => button.setFillStyle(0xD0D0D0))
        .on('pointerout', () => button.setFillStyle(0xE0E0E0));

      const buttonText = this.add.text(startX + i * buttonSpacing, buttonY, '', {
        fontSize: '12px',
        fill: '#000',
        align: 'center',
        wordWrap: { width: 150 }
      }).setOrigin(0.5);

      this.answerButtons.push({ button, text: buttonText });
    }
  }

  presentScenario() {
    if (this.currentScenario >= this.scenarios.length) {
      this.showFinalResults();
      return;
    }

    const scenario = this.scenarios[this.currentScenario];
    
    // Update progress
    this.progressText.setText(`Question: ${this.currentScenario + 1}/${this.scenarios.length}`);

    // Clear previous scenario
    if (this.scenarioText) this.scenarioText.destroy();
    if (this.itemSprite) this.itemSprite.destroy();
    if (this.itemText) this.itemText.destroy();

    // Display scenario
    this.scenarioText = this.add.text(400, 220, scenario.scenario, {
      fontSize: '18px',
      fill: '#000',
      align: 'center',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // Display item
    this.itemSprite = this.add.rectangle(400, 280, 80, 60, scenario.color);
    this.itemText = this.add.text(400, 320, scenario.item, {
      fontSize: '14px',
      fill: '#000',
      align: 'center'
    }).setOrigin(0.5);

    // Update answer buttons
    scenario.options.forEach((option, index) => {
      this.answerButtons[index].text.setText(option.text);
      
      // Color code buttons by action type
      let buttonColor;
      switch(option.action) {
        case 'reduce': buttonColor = 0x90EE90; break;
        case 'reuse': buttonColor = 0xFFE4B5; break;
        case 'recycle': buttonColor = 0xADD8E6; break;
        case 'trash': buttonColor = 0xFFB6C1; break;
        default: buttonColor = 0xE0E0E0;
      }
      this.answerButtons[index].button.setFillStyle(buttonColor);
    });
  }

  selectAnswer(optionIndex) {
    const scenario = this.scenarios[this.currentScenario];
    const selectedOption = scenario.options[optionIndex];
    
    this.score += selectedOption.points;
    if (selectedOption.points > 0) {
      this.correctAnswers++;
    }
    
    this.scoreText.setText('Score: ' + this.score);

    // Show feedback
    this.showFeedback(selectedOption);

    // Highlight selected button
    this.answerButtons[optionIndex].button.setFillStyle(
      selectedOption.points > 0 ? 0x90EE90 : 0xFF6B6B
    );

    // Move to next scenario after delay
    this.time.delayedCall(4000, () => {
      this.currentScenario++;
      this.presentScenario();
    });
  }

  showFeedback(option) {
    // Clear previous feedback
    if (this.feedbackText) this.feedbackText.destroy();
    if (this.explanationText) this.explanationText.destroy();

    // Show points
    const pointsColor = option.points > 0 ? 0x00FF00 : 0xFF0000;
    const pointsSign = option.points > 0 ? '+' : '';
    
    this.feedbackText = this.add.text(400, 360, `${pointsSign}${option.points} points`, {
      fontSize: '20px',
      fill: '#' + pointsColor.toString(16).padStart(6, '0'),
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // Show explanation
    this.explanationText = this.add.text(400, 390, option.explanation, {
      fontSize: '14px',
      fill: '#000',
      backgroundColor: '#FFFFFF',
      padding: { x: 15, y: 8 },
      align: 'center',
      wordWrap: { width: 700 }
    }).setOrigin(0.5);
  }

  showFinalResults() {
    // Clear everything
    this.children.each(child => {
      if (child !== this.scoreText) {
        child.destroy();
      }
    });

    // Background
    this.add.rectangle(400, 300, 800, 600, 0xF0F8FF);

    const percentage = Math.round((this.correctAnswers / this.scenarios.length) * 100);
    let grade, message;

    if (percentage >= 90) {
      grade = "Eco Master!";
      message = "Outstanding! You understand the Three Rs hierarchy perfectly!";
    } else if (percentage >= 70) {
      grade = "Eco Warrior!";
      message = "Great job! You have a solid understanding of environmental principles.";
    } else if (percentage >= 50) {
      grade = "Eco Learner";
      message = "Good start! Review the Three Rs hierarchy to improve.";
    } else {
      grade = "Eco Beginner";
      message = "Keep learning! Remember: Reduce > Reuse > Recycle";
    }

    // Final results
    this.add.text(400, 150, 'Three Rs Challenge Complete!', {
      fontSize: '28px',
      fill: '#000',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.add.text(400, 200, grade, {
      fontSize: '24px',
      fill: '#4169E1',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.add.text(400, 250, `Final Score: ${this.score}`, {
      fontSize: '20px',
      fill: '#000'
    }).setOrigin(0.5);

    this.add.text(400, 280, `Correct Answers: ${this.correctAnswers}/${this.scenarios.length} (${percentage}%)`, {
      fontSize: '18px',
      fill: '#000'
    }).setOrigin(0.5);

    this.add.text(400, 320, message, {
      fontSize: '16px',
      fill: '#000',
      align: 'center',
      wordWrap: { width: 600 }
    }).setOrigin(0.5);

    // Environmental tip
    this.add.text(400, 370, 'Remember: The best waste is the waste we never create!', {
      fontSize: '14px',
      fill: '#228B22',
      fontStyle: 'italic',
      backgroundColor: '#F0FFF0',
      padding: { x: 10, y: 5 }
    }).setOrigin(0.5);

    // Buttons
    const restartBtn = this.add.rectangle(400, 450, 150, 40, 0x32CD32)
      .setInteractive()
      .on('pointerdown', () => this.scene.restart());

    this.add.text(400, 450, 'Play Again', {
      fontSize: '16px',
      fill: '#fff'
    }).setOrigin(0.5);

    const menuBtn = this.add.rectangle(400, 500, 150, 40, 0x4169E1)
      .setInteractive()
      .on('pointerdown', () => window.location.href = 'index.html');

    this.add.text(400, 500, 'Back to Menu', {
      fontSize: '16px',
      fill: '#fff'
    }).setOrigin(0.5);
  }
}

// Game configuration
const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'game-container',
  backgroundColor: '#F0F8FF',
  scene: ThreeRsGame,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  }
};

// Start the game
const game = new Phaser.Game(config);