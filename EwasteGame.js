// E-Waste Disposal Game - Educational Puzzle Game
class EwasteGame extends Phaser.Scene {
  constructor() {
    super({ key: 'EwasteGame' });
    this.score = 0;
    this.level = 1;
    this.itemsToProcess = [];
    this.currentItem = null;
    this.correctDisposals = 0;
    this.totalItems = 0;
  }

  preload() {
    // Create placeholder assets
    this.load.image('phone', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');
    this.load.image('computer', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');
    this.load.image('battery', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');
  }

  create() {
    // Background
    this.add.rectangle(400, 300, 800, 600, 0xE6E6FA);
    
    // Title
    this.add.text(400, 30, 'E-Waste Disposal Center', { 
      fontSize: '28px', 
      fill: '#000',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // Instructions
    this.add.text(400, 70, 'Learn proper e-waste disposal methods!', { 
      fontSize: '16px', 
      fill: '#000'
    }).setOrigin(0.5);

    // Score display
    this.scoreText = this.add.text(16, 16, 'Score: 0', {
      fontSize: '20px',
      fill: '#000'
    });

    this.levelText = this.add.text(16, 40, 'Level: 1', {
      fontSize: '20px',
      fill: '#000'
    });

    // Create disposal options
    this.createDisposalOptions();

    // Create e-waste items database
    this.createEwasteDatabase();

    // Start first item
    this.presentNextItem();
  }

  createDisposalOptions() {
    const options = [
      { 
        name: 'Certified E-Waste Recycler', 
        color: 0x228B22, 
        x: 150, 
        y: 450,
        description: 'Professional recycling facility'
      },
      { 
        name: 'Manufacturer Take-Back', 
        color: 0x4169E1, 
        x: 400, 
        y: 450,
        description: 'Return to original manufacturer'
      },
      { 
        name: 'Retail Store Drop-off', 
        color: 0xFF8C00, 
        x: 650, 
        y: 450,
        description: 'Electronics store collection'
      },
      { 
        name: 'Regular Trash', 
        color: 0xDC143C, 
        x: 150, 
        y: 520,
        description: 'NEVER! Contains toxic materials'
      },
      { 
        name: 'Donation/Reuse', 
        color: 0x9370DB, 
        x: 400, 
        y: 520,
        description: 'If still functional'
      },
      { 
        name: 'Special Hazmat', 
        color: 0xFF1493, 
        x: 650, 
        y: 520,
        description: 'For dangerous components'
      }
    ];

    this.disposalOptions = {};
    
    options.forEach(option => {
      const btn = this.add.rectangle(option.x, option.y, 140, 60, option.color)
        .setInteractive()
        .on('pointerdown', () => this.selectDisposal(option.name))
        .on('pointerover', () => this.showOptionDescription(option.description))
        .on('pointerout', () => this.hideOptionDescription());

      this.add.text(option.x, option.y, option.name, {
        fontSize: '12px',
        fill: '#fff',
        align: 'center',
        wordWrap: { width: 130 }
      }).setOrigin(0.5);

      this.disposalOptions[option.name] = btn;
    });

    // Description area
    this.descriptionText = this.add.text(400, 380, '', {
      fontSize: '14px',
      fill: '#000',
      backgroundColor: '#FFFFFF',
      padding: { x: 10, y: 5 },
      align: 'center'
    }).setOrigin(0.5);
  }

  createEwasteDatabase() {
    this.ewasteItems = [
      {
        name: 'Old Smartphone',
        color: 0x000000,
        correctDisposal: 'Certified E-Waste Recycler',
        alternativeDisposal: 'Manufacturer Take-Back',
        info: 'Contains precious metals and toxic materials like lead and mercury',
        canDonate: true
      },
      {
        name: 'Laptop Computer',
        color: 0x708090,
        correctDisposal: 'Certified E-Waste Recycler',
        alternativeDisposal: 'Manufacturer Take-Back',
        info: 'Contains valuable materials but also hazardous substances',
        canDonate: true
      },
      {
        name: 'Car Battery',
        color: 0x2F4F4F,
        correctDisposal: 'Special Hazmat',
        alternativeDisposal: 'Certified E-Waste Recycler',
        info: 'Contains lead and sulfuric acid - extremely hazardous',
        canDonate: false
      },
      {
        name: 'LED Monitor',
        color: 0x4682B4,
        correctDisposal: 'Retail Store Drop-off',
        alternativeDisposal: 'Certified E-Waste Recycler',
        info: 'Most electronics stores accept monitors for recycling',
        canDonate: true
      },
      {
        name: 'Gaming Console',
        color: 0x800080,
        correctDisposal: 'Manufacturer Take-Back',
        alternativeDisposal: 'Certified E-Waste Recycler',
        info: 'Often has manufacturer trade-in programs',
        canDonate: true
      },
      {
        name: 'Printer Cartridge',
        color: 0x8B4513,
        correctDisposal: 'Retail Store Drop-off',
        alternativeDisposal: 'Manufacturer Take-Back',
        info: 'Many stores have cartridge recycling programs',
        canDonate: false
      },
      {
        name: 'CRT Television',
        color: 0x696969,
        correctDisposal: 'Special Hazmat',
        alternativeDisposal: 'Certified E-Waste Recycler',
        info: 'Contains lead in glass tube - requires special handling',
        canDonate: false
      },
      {
        name: 'Working Tablet',
        color: 0x20B2AA,
        correctDisposal: 'Donation/Reuse',
        alternativeDisposal: 'Manufacturer Take-Back',
        info: 'Still functional - perfect for donation to schools or charities',
        canDonate: true
      }
    ];
  }

  presentNextItem() {
    if (this.ewasteItems.length === 0) {
      this.advanceLevel();
      return;
    }

    this.currentItem = this.ewasteItems.shift();
    this.totalItems++;

    // Display current item
    if (this.currentItemSprite) {
      this.currentItemSprite.destroy();
    }
    if (this.currentItemText) {
      this.currentItemText.destroy();
    }
    if (this.currentItemInfo) {
      this.currentItemInfo.destroy();
    }

    this.currentItemSprite = this.add.rectangle(400, 200, 100, 80, this.currentItem.color);
    
    this.currentItemText = this.add.text(400, 280, this.currentItem.name, {
      fontSize: '18px',
      fill: '#000',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.currentItemInfo = this.add.text(400, 310, this.currentItem.info, {
      fontSize: '12px',
      fill: '#666',
      align: 'center',
      wordWrap: { width: 600 }
    }).setOrigin(0.5);

    // Progress indicator
    this.updateProgress();
  }

  selectDisposal(disposalMethod) {
    if (!this.currentItem) return;

    const isCorrect = disposalMethod === this.currentItem.correctDisposal || 
                     disposalMethod === this.currentItem.alternativeDisposal ||
                     (disposalMethod === 'Donation/Reuse' && this.currentItem.canDonate && this.currentItem.name.includes('Working'));

    if (isCorrect) {
      this.score += 10;
      this.correctDisposals++;
      this.showFeedback('Correct! ✓', 0x00FF00);
      this.showEducationalTip(this.currentItem, disposalMethod, true);
    } else {
      this.score -= 5;
      this.showFeedback('Incorrect! ✗', 0xFF0000);
      this.showEducationalTip(this.currentItem, disposalMethod, false);
    }

    this.scoreText.setText('Score: ' + this.score);

    // Special penalty for choosing regular trash
    if (disposalMethod === 'Regular Trash') {
      this.score -= 15;
      this.showFeedback('NEVER put e-waste in regular trash!', 0xFF0000);
      this.scoreText.setText('Score: ' + this.score);
    }

    // Move to next item after delay
    this.time.delayedCall(3000, () => {
      this.presentNextItem();
    });
  }

  showFeedback(message, color) {
    const feedback = this.add.text(400, 150, message, {
      fontSize: '20px',
      fill: '#' + color.toString(16).padStart(6, '0'),
      fontStyle: 'bold',
      backgroundColor: '#FFFFFF',
      padding: { x: 10, y: 5 }
    }).setOrigin(0.5);

    this.tweens.add({
      targets: feedback,
      alpha: 0,
      duration: 2500,
      onComplete: () => feedback.destroy()
    });
  }

  showEducationalTip(item, selectedMethod, isCorrect) {
    let tipMessage;
    
    if (isCorrect) {
      tipMessage = `Great choice! ${selectedMethod} is appropriate for ${item.name}.`;
      if (selectedMethod === 'Certified E-Waste Recycler') {
        tipMessage += ' They safely extract valuable materials and properly dispose of toxic substances.';
      } else if (selectedMethod === 'Manufacturer Take-Back') {
        tipMessage += ' Manufacturers often refurbish or responsibly recycle their products.';
      } else if (selectedMethod === 'Donation/Reuse') {
        tipMessage += ' Extending the life of electronics reduces waste!';
      }
    } else {
      tipMessage = `${item.name} should go to: ${item.correctDisposal}. ${item.info}`;
    }

    const tip = this.add.text(400, 350, tipMessage, {
      fontSize: '12px',
      fill: isCorrect ? '#228B22' : '#DC143C',
      backgroundColor: '#FFFFFF',
      padding: { x: 15, y: 8 },
      align: 'center',
      wordWrap: { width: 700 }
    }).setOrigin(0.5);

    this.time.delayedCall(2800, () => {
      if (tip.active) tip.destroy();
    });
  }

  showOptionDescription(description) {
    this.descriptionText.setText(description);
  }

  hideOptionDescription() {
    this.descriptionText.setText('');
  }

  updateProgress() {
    const itemsRemaining = this.ewasteItems.length;
    const progressText = `Items remaining this level: ${itemsRemaining}`;
    
    if (this.progressText) {
      this.progressText.destroy();
    }
    
    this.progressText = this.add.text(600, 16, progressText, {
      fontSize: '16px',
      fill: '#000'
    });
  }

  advanceLevel() {
    this.level++;
    this.levelText.setText('Level: ' + this.level);

    // Show level complete message
    const accuracy = Math.round((this.correctDisposals / this.totalItems) * 100);
    
    const levelCompleteText = this.add.text(400, 250, 
      `Level ${this.level - 1} Complete!\nAccuracy: ${accuracy}%\nScore: ${this.score}`, {
      fontSize: '20px',
      fill: '#000',
      backgroundColor: '#FFD700',
      padding: { x: 20, y: 10 },
      align: 'center'
    }).setOrigin(0.5);

    if (this.level <= 3) {
      // Continue to next level
      this.time.delayedCall(2000, () => {
        levelCompleteText.destroy();
        this.createEwasteDatabase(); // Refill items for next level
        this.presentNextItem();
      });
    } else {
      // Game complete
      this.showGameComplete();
    }
  }

  showGameComplete() {
    const finalAccuracy = Math.round((this.correctDisposals / this.totalItems) * 100);
    
    const completeText = this.add.text(400, 200, 
      `E-Waste Training Complete!\nFinal Score: ${this.score}\nOverall Accuracy: ${finalAccuracy}%\n\nYou're now ready to properly dispose of electronic waste!`, {
      fontSize: '18px',
      fill: '#000',
      backgroundColor: '#90EE90',
      padding: { x: 20, y: 15 },
      align: 'center'
    }).setOrigin(0.5);

    // Add restart button
    const restartBtn = this.add.rectangle(400, 350, 150, 40, 0x32CD32)
      .setInteractive()
      .on('pointerdown', () => this.scene.restart());

    this.add.text(400, 350, 'Play Again', {
      fontSize: '16px',
      fill: '#fff'
    }).setOrigin(0.5);

    // Add back to menu button
    const menuBtn = this.add.rectangle(400, 400, 150, 40, 0x4169E1)
      .setInteractive()
      .on('pointerdown', () => window.location.href = 'index.html');

    this.add.text(400, 400, 'Back to Menu', {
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
  backgroundColor: '#E6E6FA',
  scene: EwasteGame,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  }
};

// Start the game
const game = new Phaser.Game(config);