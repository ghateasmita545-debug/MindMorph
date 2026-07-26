import { ThreeScene } from './src/threeScene.js';
import { ObjectManager } from './src/objectManager.js';
import { AIService } from './src/aiService.js';
import { VoiceControl } from './src/voiceControl.js';
import { HandTracking } from './src/handTracking.js';
import { UIController } from './src/uiController.js';

/**
 * Main Application Orchestrator for MindMorph
 */
class MindMorphApp {
  constructor() {
    this.threeScene = null;
    this.objectManager = null;
    this.aiService = null;
    this.voiceControl = null;
    this.handTracking = null;
    this.uiController = null;

    this.lastTime = performance.now();
    this.init();
  }

  async init() {
    try {
      // 1. Initialize 3D Canvas Viewport
      const canvas = document.getElementById('three-canvas');
      const container = document.getElementById('canvas-container');
      this.threeScene = new ThreeScene(canvas, container);

      // 2. Initialize 3D Object Manager (Defaults to Rose)
      this.objectManager = new ObjectManager(this.threeScene);

      // 3. Initialize Modular AI Service
      this.aiService = new AIService();

      // 4. Initialize UI Controller
      this.uiController = new UIController();
      this.uiController.setAIStatus(this.aiService.getMode());

      // 5. Initialize Voice Control
      this.voiceControl = new VoiceControl(
        (command) => this.handleVoiceCommand(command),
        (state, text) => this.uiController.setVoiceState(state, text)
      );

      // 6. Initialize Hand Tracking Vision
      const videoElem = document.getElementById('webcam-video');
      const handCanvas = document.getElementById('hand-canvas');
      
      this.handTracking = new HandTracking(
        videoElem,
        handCanvas,
        (gestureData) => this.handleHandGesture(gestureData),
        (state, text) => this.uiController.setHandStatus(state, text)
      );

      // 7. Bind UI Events
      this.uiController.bindEvents({
        onExecuteCommand: (cmd) => this.executeCommand(cmd),
        onToggleVoice: () => this.voiceControl.toggleListening(),
        onToggleWebcam: () => this.handTracking.toggleCamera(),
        onReset: () => this.resetScene(),
        onToggleGrid: () => this.threeScene.toggleGrid(),
        onToggleAutoRotate: () => this.threeScene.toggleAutoRotate()
      });

      // Update HUD initial object values
      this.syncHUDObjectState();

      // 8. Start Main Animation Loop
      requestAnimationFrame((t) => this.animate(t));

      console.log('MindMorph AI initialized successfully!');
    } catch (err) {
      console.error('MindMorph Initialization Error:', err);
    }
  }

  /**
   * Processes natural language commands from Voice or Text
   */
  async executeCommand(commandString) {
    if (!commandString) return;

    this.uiController.showToast(`Processing: "${commandString}"`, 'info');

    // Run AI command parser
    const parsed = await this.aiService.processAICommand(commandString);
    this.uiController.updateCommandDisplay(parsed.raw, parsed.actions);

    if (!parsed.actions || parsed.actions.length === 0) {
      this.uiController.showToast('Unrecognized command intent', 'error');
      return;
    }

    // Execute parsed 3D actions
    parsed.actions.forEach((act) => {
      switch (act.type) {
        case 'create':
          this.objectManager.createObject(act.object, act.color);
          this.uiController.showToast(`Created 3D ${act.object}`, 'info');
          break;

        case 'color':
          this.objectManager.changeObjectColor(act.color);
          this.uiController.showToast(`Changed color to ${act.color}`, 'info');
          break;

        case 'scale':
          const newScale = this.objectManager.objectState.targetScale * act.delta;
          this.objectManager.scaleObject(newScale);
          this.uiController.showToast(`Scaled object`, 'info');
          break;

        case 'move':
          const curPos = this.objectManager.objectState.targetPosition;
          this.objectManager.moveObject(
            curPos.x + act.dx,
            curPos.y + act.dy,
            curPos.z + act.dz
          );
          this.uiController.showToast(`Moved ${act.direction}`, 'info');
          break;

        case 'rotate':
          const curRot = this.objectManager.objectState.targetRotation;
          this.objectManager.rotateObject(curRot.x, curRot.y + act.dy, curRot.z);
          break;

        case 'reset':
          this.resetScene();
          break;

        case 'delete':
          this.objectManager.removeCurrentObject();
          this.uiController.showToast('Cleared 3D object', 'info');
          break;
      }
    });

    this.syncHUDObjectState();
  }

  handleVoiceCommand(transcript) {
    this.executeCommand(transcript);
  }

  /**
   * Handles gesture data passed from MediaPipe hand tracker
   */
  handleHandGesture(gestureInfo) {
    this.uiController.updateGestureDisplay(gestureInfo);

    const { gesture, data } = gestureInfo;

    if (gesture === 'POINT_MOVE' && data.posX !== undefined) {
      this.objectManager.moveObject(data.posX, data.posY, this.objectManager.objectState.targetPosition.z);
    } else if (gesture === 'SWEEP' && data.rotationY !== undefined) {
      const curRot = this.objectManager.objectState.targetRotation;
      this.objectManager.rotateObject(curRot.x, curRot.y + data.rotationY, curRot.z);
    } else if (gesture === 'PINCH' && data.scaleDelta !== undefined) {
      const currentScale = this.objectManager.objectState.targetScale;
      this.objectManager.scaleObject(currentScale + data.scaleDelta * 0.15);
    } else if (gesture === 'FIST' && data.triggerReset) {
      this.resetScene();
    }

    this.syncHUDObjectState();
  }

  resetScene() {
    this.objectManager.resetTransform();
    this.uiController.showToast('Scene Reset', 'info');
    this.syncHUDObjectState();
  }

  syncHUDObjectState() {
    if (!this.objectManager) return;
    const st = this.objectManager.objectState;
    const colorHex = '#' + st.targetColor.getHexString();
    this.uiController.updateObjectInfo(st.type, colorHex, st.targetScale, st.targetPosition);
  }

  /**
   * Main Render Loop
   */
  animate(currentTime) {
    const delta = Math.min((currentTime - this.lastTime) / 1000, 0.1);
    this.lastTime = currentTime;

    if (this.objectManager) {
      this.objectManager.update(delta);
    }

    if (this.threeScene) {
      this.threeScene.update(delta);
    }

    requestAnimationFrame((t) => this.animate(t));
  }
}

// Instantiate App when DOM is loaded
window.addEventListener('DOMContentLoaded', () => {
  new MindMorphApp();
});
