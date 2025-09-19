// Plastic Run Game - Endless Runner with Environmental Theme
class PlasticRunGame extends Phaser.Scene {
  constructor() {
    super({ key: 'PlasticRunGame' });
    this.score = 0;
    this.plasticCollected = 0;
    this.gameSpeed = 200;
    this.player = null;
    this.cursors = null;
    this.plasticGroup = null;
    this.obstacleGroup = null;
    this.gameOver = false;
  }

  preload() {
    // Create placeholder assets using colored rectangles
    this.load.image('player', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');
    this.load.image('plastic', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');
    this.load.image('obstacle', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');
  }

  create() {
    // Background
    this.add.rectangle(400, 300, 800, 600, 0x87CEEB);
    
    // Ground
    this.add.rectangle(400, 550, 800, 100, 0x8B4513);
    
    // Title
    this.add.text(400, 30, 'Plastic Cleanup Run', { 
      fontSize: '28px', 
      fill: '#000',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // Instructions
    this.add.text(400, 60, 'Use ARROW KEYS to move, collect plastic, avoid obstacles!', { 
      fontSize: '14px', 
      fill: '#000'
    }).setOrigin(0.5);

    // Score display
    this.scoreText = this.add.text(16, 16, 'Score: 0', {
      fontSize: '20px',
      fill: '#000'
    });

    this.plasticText = this.add.text(16, 40, 'Plastic Collected: 0', {
      fontSize: '20px',
      fill: '#000'
    });

    // Create player (environmental hero)
    this.player = this.add.rectangle(100, 450, 40, 60, 0x00FF00);
    this.physics.add.existing(this.player);
    this.player.body.setCollideWorldBounds(true);
    this.player.body.setBounce(0.2);

    // Player label
    this.add.text(100, 380, 'ECO\nHERO', {
      fontSize: '10px',
      fill: '#000',
      align: 'center'
    }).setOrigin(0.5);

    // Create groups for plastic and obstacles
    this.plasticGroup = this.physics.add.group();
    this.obstacleGroup = this.physics.add.group();

    // Input
    this.cursors = this.input.keyboard.createCursorKeys();

    // Collisions
    this.physics.add.overlap(this.player, this.plasticGroup, this.collectPlastic, null, this);
    this.physics.add.overlap(this.player, this.obstacleGroup, this.hitObstacle, null, this);

    // Start spawning items
    this.spawnTimer = this.time.addEvent({
      delay: 1000,
      callback: this.spawnItems,
      callbackScope: this,
      loop: true
    });

    // Increase difficulty over time
    this.difficultyTimer = this.time.addEvent({
      delay: 5000,
      callback: this.increaseDifficulty,
      callbackScope: this,
      loop: true
    });

    // Add some environmental elements
    this.createEnvironmentalElements();
  }

  createEnvironmentalElements() {
    // Add some clouds
    for (let i = 0; i < 5; i++) {
      const cloud = this.add.rectangle(
        Phaser.Math.Between(100, 700),
        Phaser.Math.Between(100, 200),
        60, 30, 0xFFFFFF
      );
      cloud.alpha = 0.7;
    }

    // Add trees in background
    for (let i = 0; i < 3; i++) {
      const tree = this.add.rectangle(
        Phaser.Math.Between(200, 600),
        420,
        20, 80, 0x228B22
      );
      tree.alpha = 0.5;
    }
  }

  update() {
    if (this.gameOver) return;

    // Player movement
    if (this.cursors.left.isDown) {
      this.player.body.setVelocityX(-200);
    } else if (this.cursors.right.isDown) {
      this.player.body.setVelocityX(200);
    } else {
      this.player.body.setVelocityX(0);
    }

    if (this.cursors.up.isDown && this.player.body.touching.down) {
      this.player.body.setVelocityY(-400);
    }

    // Move items towards player
    this.plasticGroup.children.entries.forEach(plastic => {
      plastic.x -= this.gameSpeed * 0.016;
      if (plastic.x < -50) {
        plastic.destroy();
      }
    });

    this.obstacleGroup.children.entries.forEach(obstacle => {
      obstacle.x -= this.gameSpeed * 0.016;
      if (obstacle.x < -50) {
        obstacle.destroy();
      }
    });
  }

  spawnItems() {
    if (this.gameOver) return;

    // Randomly decide what to spawn
    const spawnChance = Math.random();
    
    if (spawnChance < 0.6) {
      this.spawnPlastic();
    } else if (spawnChance < 0.9) {
      this.spawnObstacle();
    } else {
      this.spawnBonusItem();
    }
  }

  spawnPlastic() {
    const plasticTypes = [
      { color: 0x00FFFF, name: 'Bottle', points: 10 },
      { color: 0xFFFF00, name: 'Bag', points: 15 },
      { color: 0xFF69B4, name: 'Container', points: 20 },
      { color: 0x9370DB, name: 'Cup', points: 12 }
    ];

    const plasticType = Phaser.Utils.Array.GetRandom(plasticTypes);
    const y = Phaser.Math.Between(350, 480);
    
    const plastic = this.add.rectangle(850, y, 30, 30, plasticType.color);
    this.physics.add.existing(plastic);
    plastic.setData('points', plasticType.points);
    plastic.setData('type', plasticType.name);
    
    this.plasticGroup.add(plastic);

    // Add floating label
    const label = this.add.text(plastic.x, plastic.y - 20, plasticType.name, {
      fontSize: '10px',
      fill: '#000'
    }).setOrigin(0.5);

    // Make label follow plastic
    plastic.setData('label', label);
  }

  spawnObstacle() {
    const obstacleTypes = [
      { color: 0x8B4513, name: 'Rock', width: 40, height: 30 },
      { color: 0x696969, name: 'Trash', width: 50, height: 40 },
      { color: 0x2F4F4F, name: 'Debris', width: 35, height: 35 }
    ];

    const obstacleType = Phaser.Utils.Array.GetRandom(obstacleTypes);
    const y = Phaser.Math.Between(400, 480);
    
    const obstacle = this.add.rectangle(850, y, obstacleType.width, obstacleType.height, obstacleType.color);
    this.physics.add.existing(obstacle);
    obstacle.setData('type', obstacleType.name);
    
    this.obstacleGroup.add(obstacle);
  }

  spawnBonusItem() {
    const y = Phaser.Math.Between(300, 400);
    const bonus = this.add.rectangle(850, y, 25, 25, 0xFFD700);
    this.physics.add.existing(bonus);
    bonus.setData('points', 50);
    bonus.setData('type', 'Recycling Symbol');
    
    this.plasticGroup.add(bonus);

    // Add sparkle effect
    const sparkle = this.add.text(bonus.x, bonus.y, '★', {
      fontSize: '20px',
      fill: '#FFD700'
    }).setOrigin(0.5);
    bonus.setData('sparkle', sparkle);
  }

  collectPlastic(player, plastic) {
    const points = plastic.getData('points');
    const type = plastic.getData('type');
    
    this.score += points;
    this.plasticCollected++;
    
    this.scoreText.setText('Score: ' + this.score);
    this.plasticText.setText('Plastic Collected: ' + this.plasticCollected);

    // Show points gained
    this.showFloatingText(plastic.x, plastic.y, `+${points}`, 0x00FF00);
    
    // Show environmental message
    this.showEnvironmentalMessage(type);

    // Clean up label and sparkle if they exist
    const label = plastic.getData('label');
    const sparkle = plastic.getData('sparkle');
    if (label) label.destroy();
    if (sparkle) sparkle.destroy();
    
    plastic.destroy();
  }

  hitObstacle(player, obstacle) {
    this.gameOver = true;
    const obstacleType = obstacle.getData('type');
    
    // Show impact effect
    this.showFloatingText(obstacle.x, obstacle.y, 'OUCH!', 0xFF0000);
    
    // Stop player
    this.player.body.setVelocity(0, 0);
    this.player.setTint(0xFF0000);

    // Stop timers
    this.spawnTimer.destroy();
    this.difficultyTimer.destroy();

    // Show game over screen
    this.time.delayedCall(1000, () => {
      this.showGameOver();
    });
  }

  showFloatingText(x, y, text, color) {
    const floatingText = this.add.text(x, y, text, {
      fontSize: '16px',
      fill: '#' + color.toString(16).padStart(6, '0'),
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.tweens.add({
      targets: floatingText,
      y: y - 50,
      alpha: 0,
      duration: 1000,
      onComplete: () => floatingText.destroy()
    });
  }

  showEnvironmentalMessage(itemType) {
    const messages = {
      'Bottle': 'Plastic bottles take 450 years to decompose!',
      'Bag': 'Plastic bags harm marine life!',
      'Container': 'Food containers are often single-use waste!',
      'Cup': 'Coffee cups have plastic lining!',
      'Recycling Symbol': 'Recycling saves energy and resources!'
    };

    const message = messages[itemType] || 'Great job cleaning up!';
    
    const messageText = this.add.text(400, 100, message, {
      fontSize: '12px',
      fill: '#228B22',
      backgroundColor: '#FFFFFF',
      padding: { x: 10, y: 5 },
      align: 'center'
    }).setOrigin(0.5);

    this.time.delayedCall(2000, () => {
      if (messageText.active) messageText.destroy();
    });
  }

  increaseDifficulty() {
    this.gameSpeed = Math.min(400, this.gameSpeed + 20);
    this.spawnTimer.delay = Math.max(300, this.spawnTimer.delay - 50);
  }

  showGameOver() {
    const gameOverText = this.add.text(400, 250, 
      `Environmental Mission Complete!\nScore: ${this.score}\nPlastic Collected: ${this.plasticCollected}\n\nYou helped clean the environment!`, {
      fontSize: '20px',
      fill: '#000',
      backgroundColor: '#FFFF00',
      padding: { x: 20, y: 10 },
      align: 'center'
    }).setOrigin(0.5);

    // Add restart button
    const restartBtn = this.add.rectangle(400, 380, 150, 40, 0x32CD32)
      .setInteractive()
      .on('pointerdown', () => this.scene.restart());

    this.add.text(400, 380, 'Play Again', {
      fontSize: '16px',
      fill: '#fff'
    }).setOrigin(0.5);

    // Add back to menu button
    const menuBtn = this.add.rectangle(400, 430, 150, 40, 0x4169E1)
      .setInteractive()
      .on('pointerdown', () => window.location.href = 'index.html');

    this.add.text(400, 430, 'Back to Menu', {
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
  backgroundColor: '#87CEEB',
  scene: PlasticRunGame,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  }
};

// Start the game
const game = new Phaser.Game(config);