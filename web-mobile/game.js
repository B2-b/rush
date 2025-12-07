/**
 * Rush Hour - Vineyard Escape
 * Premium Mobile Puzzle Game
 *
 * A sliding block puzzle game where you must help the red cart
 * escape the vineyard courtyard by sliding other carts out of the way.
 */

// ============================================
// Game Configuration & Constants
// ============================================

const CONFIG = {
    BOARD_SIZE: 6,
    CELL_PADDING: 0.08,
    PIECE_CORNER_RADIUS: 0.12,
    ANIMATION_DURATION: 150,
    DRAG_THRESHOLD: 5,
    EXIT_ROW: 2, // Row where the primary piece exits (0-indexed)
};

// Color palette matching the French vineyard theme
const COLORS = {
    // Board colors
    boardBg: '#d4c9a9',
    gridLine: 'rgba(139, 105, 20, 0.3)',
    cellBg: '#c4b896',

    // Primary piece (red wine cart)
    primary: '#c94c4c',
    primaryDark: '#a63d40',
    primaryHighlight: '#d96666',

    // Secondary piece colors (various carts)
    pieces: [
        { main: '#5a8a4a', dark: '#3a6a2a', light: '#7aaa6a' }, // Green - olive cart
        { main: '#6688aa', dark: '#4466888', light: '#88aacc' }, // Blue - cheese cart
        { main: '#aa7744', dark: '#885522', light: '#ccaa66' }, // Brown - bread cart
        { main: '#8866aa', dark: '#664488', light: '#aa88cc' }, // Purple - grape cart
        { main: '#aa8866', dark: '#886644', light: '#ccaa88' }, // Tan - hay cart
        { main: '#668888', dark: '#446666', light: '#88aaaa' }, // Teal - market cart
        { main: '#aa6688', dark: '#884466', light: '#cc88aa' }, // Pink - flower cart
        { main: '#888866', dark: '#666644', light: '#aaaa88' }, // Olive - wine barrel
        { main: '#7788aa', dark: '#556688', light: '#99aacc' }, // Slate - wood cart
        { main: '#aa7766', dark: '#885544', light: '#cc9988' }, // Coral - misc cart
    ],

    // Wall/obstacle color
    wall: '#5d4037',
    wallBolt: '#8b7355',

    // Exit indicator
    exit: '#c94c4c',
};

// ============================================
// Level Data - 40 Classic Rush Hour Puzzles
// ============================================

const LEVELS = [
    { desc: '..B.CC..B...AAB...DDD..E.....E.....E', optimal: 9 },
    { desc: '..B.....B..C..BAACDDDE.C...EFF......', optimal: 10 },
    { desc: 'BCDDE.BCFFE.AAGH....GHI...JHI...J...', optimal: 14 },
    { desc: '......  ..B.C.AAB.CDEEE.CDFGH.IIFGH.JJ', optimal: 18 },
    { desc: '..BBB.CCC.D.AA..DEFFF.DEG.H.IIGHJJ', optimal: 20 },
    { desc: '........B..CAAB..CD.BEEFdgghifjjjhif', optimal: 22 },
    { desc: '..BBC..DDDCE..AACE..FGGG..FHII...HJJ', optimal: 25 },
    { desc: 'BBCDEEFFCDGH.IAAGH.I.....I.JJJ......', optimal: 28 },
    { desc: 'BCCD..B.ED.FAAE..FGGHHHI..J..I..J...', optimal: 25 },
    { desc: '.BCCDD.B...E.B.AAE.F.GHH.F.GIJ.KKKIJ', optimal: 29 },
    { desc: 'BBBC.D..EC.DAAE..F..EGGFHHH.I..JJ.I.', optimal: 27 },
    { desc: 'BBCDE.F.CDE.FAADEG.....G.HII.G.H.JJJ', optimal: 31 },
    { desc: '.BBCCCDDDEFGAAHEFGI.HJJKILLJKMMNNNJK', optimal: 32 },
    { desc: 'BBC...D.CEEED.AAF.....F.GGHHHI.....I', optimal: 24 },
    { desc: 'BCDDEEBCJFFFBG.AAHIG.JJHIKKKLMNNNLM', optimal: 34 },
    { desc: '...BCC...BDDAAEFGHIIEFGHJKKKLMJNNNLM', optimal: 36 },
    { desc: 'BBBCCDEEFGGDAAFH.I...HJIKLLHJKMMMNN', optimal: 37 },
    { desc: '.BCCCD.B...D.AAEFGHHIEFGJ.IKKGJ.ILLL', optimal: 38 },
    { desc: '..BCCC..B..DAAE..DFFE.GH.IJJGH.IKKKH', optimal: 35 },
    { desc: '...BCC...B..AADE.F..DEGFHIIIGKH....K', optimal: 33 },
    { desc: 'BBCD..E.CD..EAAD..E..FFFGGG.HIJJ..HI', optimal: 30 },
    { desc: '.BCCDE.BFGDEAAFGHIJ.KLHIJ.KL.IJMMMNN', optimal: 39 },
    { desc: 'B.C.DDB.CEEEFAAG.HFI.G.HFIJJKLMMNNKL', optimal: 40 },
    { desc: 'B.CDDDB.CE..BAAE..FFGG.H.....HIIJJ.H', optimal: 28 },
    { desc: 'BB.CDE...CDEFAAC.GF.HIIGGJJH..GKKH..', optimal: 32 },
    { desc: 'B..C..B..CDDBAAE....FEGG..FHHI..F..I', optimal: 26 },
    { desc: 'BBC.DDE.C...E.AAF.EGGGFH...IFH...IJJ', optimal: 27 },
    { desc: 'BBCCCDEJFFDEJAAGIHHIJGKKLJG..LMMM', optimal: 40 },
    { desc: 'BBC.DE..C.DE..CAAE...FGGHIIF..H..F..', optimal: 23 },
    { desc: 'B.CCC.BDDDEFAAGHEFIIGGEFH..JKK.LLJ..', optimal: 35 },
    { desc: 'BCDDEFBC..EFGAAH.IGJJH.IG.KLLLMMKNNN', optimal: 43 },
    { desc: 'BBBCDEFGGCDEF.AADEHHI...JIKK..JLLMM', optimal: 42 },
    { desc: 'BBCCCDE.FFGDEJAAGHIIJKKHLLJ.MNNNM..', optimal: 45 },
    { desc: 'BCCD.EB.FD.EAAFD.GHHIIJG..K.J...KLLL', optimal: 36 },
    { desc: 'BB.C.DEF.C.DEFAAGHI.JJKGHIL.KGHI.LMM', optimal: 47 },
    { desc: 'BCCD..B..DEEBAAF....GFHH..GIIJ..G..J', optimal: 34 },
    { desc: 'BBBCDEFGGCDEF.AAD.HHI...JI.KK.JLLMM', optimal: 44 },
    { desc: 'BCDDE.BCF.EGBAAFAAGHHHIJIKKJLLJMM.', optimal: 48 },
    { desc: '..BCCC..BDEE FAADGHFI..GHJIKKGLLJMMNNL', optimal: 50 },
    { desc: 'BCCDDDBJEF..AAG.F.HHGIIJ.KKL.JMMML.J', optimal: 51 },
];

// Clean up level descriptions (remove spaces that might have been added for readability)
LEVELS.forEach(level => {
    level.desc = level.desc.replace(/\s/g, '');
    // Ensure proper length
    if (level.desc.length !== 36) {
        console.warn(`Level has incorrect length: ${level.desc.length}`);
    }
});

// ============================================
// Piece Class
// ============================================

class Piece {
    constructor(position, size, orientation, isWall = false) {
        this.position = position;
        this.size = size;
        this.orientation = orientation; // 'horizontal' or 'vertical'
        this.isWall = isWall;

        // Animation properties
        this.displayPosition = position;
        this.animating = false;
    }

    get stride() {
        return this.orientation === 'horizontal' ? 1 : CONFIG.BOARD_SIZE;
    }

    get row() {
        return Math.floor(this.position / CONFIG.BOARD_SIZE);
    }

    get col() {
        return this.position % CONFIG.BOARD_SIZE;
    }

    get displayRow() {
        return Math.floor(this.displayPosition / CONFIG.BOARD_SIZE);
    }

    get displayCol() {
        return this.displayPosition % CONFIG.BOARD_SIZE;
    }

    // Get all cell indices occupied by this piece
    getCells() {
        const cells = [];
        let idx = this.position;
        for (let i = 0; i < this.size; i++) {
            cells.push(idx);
            idx += this.stride;
        }
        return cells;
    }

    // Check if piece occupies a specific cell
    occupies(cellIndex) {
        let idx = this.position;
        for (let i = 0; i < this.size; i++) {
            if (idx === cellIndex) return true;
            idx += this.stride;
        }
        return false;
    }

    // Move piece by steps
    move(steps) {
        this.position += this.stride * steps;
    }

    // Update display position for smooth animation
    updateDisplay(targetPosition, progress) {
        if (progress >= 1) {
            this.displayPosition = this.position;
            this.animating = false;
        } else {
            const startPos = this.displayPosition;
            this.displayPosition = startPos + (targetPosition - startPos) * progress;
            this.animating = true;
        }
    }
}

// ============================================
// Board Class
// ============================================

class Board {
    constructor(desc) {
        this.size = CONFIG.BOARD_SIZE;
        this.pieces = [];
        this.walls = [];
        this.occupied = new Array(this.size * this.size).fill(false);

        this.parseDescription(desc);
    }

    parseDescription(desc) {
        if (desc.length !== this.size * this.size) {
            console.error(`Invalid board description length: ${desc.length}`);
            return;
        }

        // Find positions for each label
        const positions = new Map();
        for (let i = 0; i < desc.length; i++) {
            const label = desc[i];
            if (label === '.' || label === 'o') continue;

            if (label === 'x') {
                this.walls.push(i);
                this.occupied[i] = true;
            } else {
                if (!positions.has(label)) {
                    positions.set(label, []);
                }
                positions.get(label).push(i);
            }
        }

        // Sort labels alphabetically (A should be first - primary piece)
        const labels = Array.from(positions.keys()).sort();

        // Create pieces
        for (const label of labels) {
            const ps = positions.get(label);
            if (ps.length < 2) continue;

            const stride = ps[1] - ps[0];
            if (stride !== 1 && stride !== this.size) {
                console.error(`Invalid piece shape for ${label}`);
                continue;
            }

            const orientation = stride === 1 ? 'horizontal' : 'vertical';
            const piece = new Piece(ps[0], ps.length, orientation);

            this.pieces.push(piece);
            for (const p of ps) {
                this.occupied[p] = true;
            }
        }

        // Add wall pieces (immovable)
        for (const wallPos of this.walls) {
            // Walls are handled separately, not as pieces
        }
    }

    // Get piece at a specific cell index
    getPieceAt(cellIndex) {
        for (let i = 0; i < this.pieces.length; i++) {
            if (this.pieces[i].occupies(cellIndex)) {
                return i;
            }
        }
        return -1;
    }

    // Check if a cell is occupied
    isOccupied(cellIndex) {
        return this.occupied[cellIndex];
    }

    // Get all valid moves for a piece
    getMovesForPiece(pieceIndex) {
        const piece = this.pieces[pieceIndex];
        if (piece.isWall) return [];

        const moves = [];
        const stride = piece.stride;

        // Calculate movement bounds
        let reverseSteps, forwardSteps;
        if (piece.orientation === 'horizontal') {
            const x = piece.col;
            reverseSteps = -x;
            forwardSteps = this.size - piece.size - x;
        } else {
            const y = piece.row;
            reverseSteps = -y;
            forwardSteps = this.size - piece.size - y;
        }

        // Check reverse direction (negative steps)
        let idx = piece.position - stride;
        for (let steps = -1; steps >= reverseSteps; steps--) {
            if (this.occupied[idx]) break;
            moves.push(steps);
            idx -= stride;
        }

        // Check forward direction (positive steps)
        idx = piece.position + piece.size * stride;
        for (let steps = 1; steps <= forwardSteps; steps++) {
            if (this.occupied[idx]) break;
            moves.push(steps);
            idx += stride;
        }

        return moves;
    }

    // Execute a move
    doMove(pieceIndex, steps) {
        const piece = this.pieces[pieceIndex];
        const stride = piece.stride;

        // Clear old occupied cells
        let idx = piece.position;
        for (let i = 0; i < piece.size; i++) {
            this.occupied[idx] = false;
            idx += stride;
        }

        // Move piece
        piece.move(steps);

        // Set new occupied cells
        idx = piece.position;
        for (let i = 0; i < piece.size; i++) {
            this.occupied[idx] = true;
            idx += stride;
        }
    }

    // Check if puzzle is solved (primary piece at exit)
    isSolved() {
        if (this.pieces.length === 0) return false;
        const primary = this.pieces[0];
        const x = primary.col;
        return x + primary.size === this.size;
    }

    // Get board state as string (for undo/comparison)
    getState() {
        return this.pieces.map(p => p.position).join(',');
    }

    // Clone the board
    clone() {
        const newBoard = new Board('.' .repeat(36));
        newBoard.pieces = this.pieces.map(p =>
            new Piece(p.position, p.size, p.orientation, p.isWall)
        );
        newBoard.walls = [...this.walls];
        newBoard.occupied = [...this.occupied];
        return newBoard;
    }
}

// ============================================
// Game State Manager
// ============================================

class GameState {
    constructor() {
        this.currentLevel = this.loadProgress();
        this.completedLevels = this.loadCompletedLevels();
        this.levelStars = this.loadLevelStars();
    }

    loadProgress() {
        const saved = localStorage.getItem('rushHour_currentLevel');
        return saved ? parseInt(saved, 10) : 0;
    }

    saveProgress() {
        localStorage.setItem('rushHour_currentLevel', this.currentLevel.toString());
    }

    loadCompletedLevels() {
        const saved = localStorage.getItem('rushHour_completed');
        return saved ? JSON.parse(saved) : [];
    }

    saveCompletedLevels() {
        localStorage.setItem('rushHour_completed', JSON.stringify(this.completedLevels));
    }

    loadLevelStars() {
        const saved = localStorage.getItem('rushHour_stars');
        return saved ? JSON.parse(saved) : {};
    }

    saveLevelStars() {
        localStorage.setItem('rushHour_stars', JSON.stringify(this.levelStars));
    }

    completeLevel(levelIndex, moves, optimal) {
        if (!this.completedLevels.includes(levelIndex)) {
            this.completedLevels.push(levelIndex);
        }

        // Calculate stars (3 = optimal, 2 = within 150%, 1 = completed)
        let stars = 1;
        if (moves <= optimal) {
            stars = 3;
        } else if (moves <= optimal * 1.5) {
            stars = 2;
        }

        // Save best stars
        const current = this.levelStars[levelIndex] || 0;
        if (stars > current) {
            this.levelStars[levelIndex] = stars;
        }

        // Unlock next level
        if (levelIndex >= this.currentLevel && levelIndex < LEVELS.length - 1) {
            this.currentLevel = levelIndex + 1;
        }

        this.saveProgress();
        this.saveCompletedLevels();
        this.saveLevelStars();

        return stars;
    }

    isLevelUnlocked(levelIndex) {
        return levelIndex <= this.currentLevel || this.completedLevels.includes(levelIndex);
    }

    getStars(levelIndex) {
        return this.levelStars[levelIndex] || 0;
    }

    getTotalStars() {
        return Object.values(this.levelStars).reduce((a, b) => a + b, 0);
    }
}

// ============================================
// Game Renderer (Canvas)
// ============================================

class GameRenderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.cellSize = 0;
        this.board = null;
        this.highlightedPiece = -1;

        this.setupCanvas();
        window.addEventListener('resize', () => this.setupCanvas());
    }

    setupCanvas() {
        const container = this.canvas.parentElement;
        const size = Math.min(container.clientWidth, container.clientHeight);
        const dpr = window.devicePixelRatio || 1;

        this.canvas.width = size * dpr;
        this.canvas.height = size * dpr;
        this.canvas.style.width = `${size}px`;
        this.canvas.style.height = `${size}px`;

        this.ctx.scale(dpr, dpr);
        this.displaySize = size;
        this.cellSize = size / CONFIG.BOARD_SIZE;

        if (this.board) {
            this.render();
        }
    }

    setBoard(board) {
        this.board = board;
        this.render();
    }

    render(dragPiece = -1, dragOffset = 0) {
        if (!this.board) return;

        const ctx = this.ctx;
        const cellSize = this.cellSize;

        // Clear canvas
        ctx.clearRect(0, 0, this.displaySize, this.displaySize);

        // Draw background
        this.drawBackground();

        // Draw grid
        this.drawGrid();

        // Draw walls
        this.drawWalls();

        // Draw exit indicator
        this.drawExit();

        // Draw pieces (except dragging piece)
        for (let i = 0; i < this.board.pieces.length; i++) {
            if (i === dragPiece) continue;
            this.drawPiece(i, 0);
        }

        // Draw dragging piece on top
        if (dragPiece >= 0) {
            this.drawPiece(dragPiece, dragOffset);
        }
    }

    drawBackground() {
        const ctx = this.ctx;
        const size = this.displaySize;

        // Create subtle stone texture pattern
        const gradient = ctx.createLinearGradient(0, 0, size, size);
        gradient.addColorStop(0, COLORS.boardBg);
        gradient.addColorStop(0.5, COLORS.cellBg);
        gradient.addColorStop(1, COLORS.boardBg);

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, size, size);
    }

    drawGrid() {
        const ctx = this.ctx;
        const cellSize = this.cellSize;
        const size = CONFIG.BOARD_SIZE;

        ctx.strokeStyle = COLORS.gridLine;
        ctx.lineWidth = 1;

        // Draw grid lines
        for (let i = 1; i < size; i++) {
            // Vertical lines
            ctx.beginPath();
            ctx.moveTo(i * cellSize, 0);
            ctx.lineTo(i * cellSize, this.displaySize);
            ctx.stroke();

            // Horizontal lines
            ctx.beginPath();
            ctx.moveTo(0, i * cellSize);
            ctx.lineTo(this.displaySize, i * cellSize);
            ctx.stroke();
        }
    }

    drawWalls() {
        const ctx = this.ctx;
        const cellSize = this.cellSize;

        for (const wallPos of this.board.walls) {
            const x = (wallPos % CONFIG.BOARD_SIZE) * cellSize;
            const y = Math.floor(wallPos / CONFIG.BOARD_SIZE) * cellSize;
            const padding = cellSize * 0.05;

            // Wall block
            ctx.fillStyle = COLORS.wall;
            this.roundRect(x + padding, y + padding, cellSize - padding * 2, cellSize - padding * 2, cellSize * 0.1);
            ctx.fill();

            // Bolts in corners
            ctx.fillStyle = COLORS.wallBolt;
            const boltRadius = cellSize * 0.04;
            const boltOffset = cellSize * 0.15;

            const positions = [
                [x + boltOffset, y + boltOffset],
                [x + cellSize - boltOffset, y + boltOffset],
                [x + boltOffset, y + cellSize - boltOffset],
                [x + cellSize - boltOffset, y + cellSize - boltOffset],
            ];

            for (const [bx, by] of positions) {
                ctx.beginPath();
                ctx.arc(bx, by, boltRadius, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    drawExit() {
        const ctx = this.ctx;
        const cellSize = this.cellSize;
        const exitY = CONFIG.EXIT_ROW * cellSize + cellSize / 2;

        // Exit notch on right side
        ctx.fillStyle = COLORS.exit;
        ctx.globalAlpha = 0.3;
        ctx.fillRect(this.displaySize - 4, exitY - cellSize * 0.4, 4, cellSize * 0.8);
        ctx.globalAlpha = 1;
    }

    drawPiece(pieceIndex, offset = 0) {
        const ctx = this.ctx;
        const cellSize = this.cellSize;
        const piece = this.board.pieces[pieceIndex];
        const padding = cellSize * CONFIG.CELL_PADDING;

        // Calculate position
        let x = piece.displayCol * cellSize;
        let y = piece.displayRow * cellSize;

        // Apply drag offset
        if (offset !== 0) {
            if (piece.orientation === 'horizontal') {
                x += offset;
            } else {
                y += offset;
            }
        }

        // Calculate dimensions
        let width, height;
        if (piece.orientation === 'horizontal') {
            width = cellSize * piece.size - padding * 2;
            height = cellSize - padding * 2;
        } else {
            width = cellSize - padding * 2;
            height = cellSize * piece.size - padding * 2;
        }

        // Get colors
        let mainColor, darkColor, lightColor;
        if (pieceIndex === 0) {
            mainColor = COLORS.primary;
            darkColor = COLORS.primaryDark;
            lightColor = COLORS.primaryHighlight;
        } else {
            const colorIndex = (pieceIndex - 1) % COLORS.pieces.length;
            const colors = COLORS.pieces[colorIndex];
            mainColor = colors.main;
            darkColor = colors.dark;
            lightColor = colors.light;
        }

        const cornerRadius = cellSize * CONFIG.PIECE_CORNER_RADIUS;

        // Shadow
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 8;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 4;

        // Main body
        ctx.fillStyle = mainColor;
        this.roundRect(x + padding, y + padding, width, height, cornerRadius);
        ctx.fill();

        // Reset shadow
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        // Highlight (top)
        ctx.fillStyle = lightColor;
        ctx.globalAlpha = 0.5;
        this.roundRect(x + padding, y + padding, width, height * 0.3, cornerRadius);
        ctx.fill();
        ctx.globalAlpha = 1;

        // Border
        ctx.strokeStyle = darkColor;
        ctx.lineWidth = 2;
        this.roundRect(x + padding, y + padding, width, height, cornerRadius);
        ctx.stroke();

        // Draw decorative details
        this.drawPieceDetails(x + padding, y + padding, width, height, piece, pieceIndex);

        // Highlight if selected
        if (pieceIndex === this.highlightedPiece) {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
            ctx.lineWidth = 3;
            this.roundRect(x + padding - 2, y + padding - 2, width + 4, height + 4, cornerRadius + 2);
            ctx.stroke();
        }
    }

    drawPieceDetails(x, y, width, height, piece, pieceIndex) {
        const ctx = this.ctx;
        const isHorizontal = piece.orientation === 'horizontal';

        // Draw wheels or circles to indicate it's a cart
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        const wheelRadius = Math.min(width, height) * 0.12;
        const margin = wheelRadius * 1.5;

        if (isHorizontal) {
            // Wheels at left and right ends
            ctx.beginPath();
            ctx.arc(x + margin, y + height - margin, wheelRadius, 0, Math.PI * 2);
            ctx.arc(x + width - margin, y + height - margin, wheelRadius, 0, Math.PI * 2);
            ctx.fill();

            // Add another pair if it's a truck (3 cells)
            if (piece.size === 3) {
                ctx.beginPath();
                ctx.arc(x + width / 2, y + height - margin, wheelRadius, 0, Math.PI * 2);
                ctx.fill();
            }
        } else {
            // Wheels at top and bottom
            ctx.beginPath();
            ctx.arc(x + width - margin, y + margin, wheelRadius, 0, Math.PI * 2);
            ctx.arc(x + width - margin, y + height - margin, wheelRadius, 0, Math.PI * 2);
            ctx.fill();

            if (piece.size === 3) {
                ctx.beginPath();
                ctx.arc(x + width - margin, y + height / 2, wheelRadius, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Primary piece gets a special marker
        if (pieceIndex === 0) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
            const centerX = x + width / 2;
            const centerY = y + height / 2;
            const starSize = Math.min(width, height) * 0.25;

            // Simple star/diamond shape
            ctx.beginPath();
            ctx.moveTo(centerX, centerY - starSize);
            ctx.lineTo(centerX + starSize * 0.7, centerY);
            ctx.lineTo(centerX, centerY + starSize);
            ctx.lineTo(centerX - starSize * 0.7, centerY);
            ctx.closePath();
            ctx.fill();
        }
    }

    roundRect(x, y, width, height, radius) {
        const ctx = this.ctx;
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + width - radius, y);
        ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
        ctx.lineTo(x + width, y + height - radius);
        ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        ctx.lineTo(x + radius, y + height);
        ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
    }

    getCellFromPoint(x, y) {
        const rect = this.canvas.getBoundingClientRect();
        const canvasX = x - rect.left;
        const canvasY = y - rect.top;

        const col = Math.floor(canvasX / this.cellSize);
        const row = Math.floor(canvasY / this.cellSize);

        if (col < 0 || col >= CONFIG.BOARD_SIZE || row < 0 || row >= CONFIG.BOARD_SIZE) {
            return -1;
        }

        return row * CONFIG.BOARD_SIZE + col;
    }

    getPointInCanvas(x, y) {
        const rect = this.canvas.getBoundingClientRect();
        return {
            x: x - rect.left,
            y: y - rect.top
        };
    }
}

// ============================================
// Input Handler (Touch & Mouse)
// ============================================

class InputHandler {
    constructor(canvas, game) {
        this.canvas = canvas;
        this.game = game;
        this.isDragging = false;
        this.dragPiece = -1;
        this.dragStart = null;
        this.dragCurrent = null;
        this.dragMin = 0;
        this.dragMax = 0;

        this.setupEventListeners();
    }

    setupEventListeners() {
        // Mouse events
        this.canvas.addEventListener('mousedown', (e) => this.onPointerDown(e.clientX, e.clientY));
        this.canvas.addEventListener('mousemove', (e) => this.onPointerMove(e.clientX, e.clientY));
        this.canvas.addEventListener('mouseup', () => this.onPointerUp());
        this.canvas.addEventListener('mouseleave', () => this.onPointerUp());

        // Touch events
        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            this.onPointerDown(touch.clientX, touch.clientY);
        }, { passive: false });

        this.canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            this.onPointerMove(touch.clientX, touch.clientY);
        }, { passive: false });

        this.canvas.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.onPointerUp();
        }, { passive: false });

        this.canvas.addEventListener('touchcancel', () => this.onPointerUp());
    }

    onPointerDown(x, y) {
        if (!this.game.board || this.game.isAnimating) return;

        const cellIndex = this.game.renderer.getCellFromPoint(x, y);
        if (cellIndex < 0) return;

        const pieceIndex = this.game.board.getPieceAt(cellIndex);
        if (pieceIndex < 0) return;

        const piece = this.game.board.pieces[pieceIndex];
        if (piece.isWall) return;

        this.isDragging = true;
        this.dragPiece = pieceIndex;
        this.dragStart = this.game.renderer.getPointInCanvas(x, y);
        this.dragCurrent = { ...this.dragStart };

        // Calculate drag bounds
        const moves = this.game.board.getMovesForPiece(pieceIndex);
        this.dragMin = 0;
        this.dragMax = 0;

        for (const steps of moves) {
            this.dragMin = Math.min(this.dragMin, steps);
            this.dragMax = Math.max(this.dragMax, steps);
        }

        // Convert to pixels
        const cellSize = this.game.renderer.cellSize;
        this.dragMin *= cellSize;
        this.dragMax *= cellSize;

        this.game.renderer.highlightedPiece = pieceIndex;
        this.game.renderer.render();
    }

    onPointerMove(x, y) {
        if (!this.isDragging || this.dragPiece < 0) return;

        this.dragCurrent = this.game.renderer.getPointInCanvas(x, y);
        const piece = this.game.board.pieces[this.dragPiece];

        let offset;
        if (piece.orientation === 'horizontal') {
            offset = this.dragCurrent.x - this.dragStart.x;
        } else {
            offset = this.dragCurrent.y - this.dragStart.y;
        }

        // Clamp to valid range
        offset = Math.max(this.dragMin, Math.min(this.dragMax, offset));

        this.game.renderer.render(this.dragPiece, offset);
    }

    onPointerUp() {
        if (!this.isDragging || this.dragPiece < 0) {
            this.reset();
            return;
        }

        const piece = this.game.board.pieces[this.dragPiece];
        const cellSize = this.game.renderer.cellSize;

        let offset;
        if (piece.orientation === 'horizontal') {
            offset = this.dragCurrent.x - this.dragStart.x;
        } else {
            offset = this.dragCurrent.y - this.dragStart.y;
        }

        // Clamp to valid range
        offset = Math.max(this.dragMin, Math.min(this.dragMax, offset));

        // Convert to steps
        const steps = Math.round(offset / cellSize);

        if (steps !== 0) {
            // Validate move
            const validMoves = this.game.board.getMovesForPiece(this.dragPiece);
            if (validMoves.includes(steps)) {
                this.game.makeMove(this.dragPiece, steps);
            }
        }

        this.reset();
        this.game.renderer.render();
    }

    reset() {
        this.isDragging = false;
        this.dragPiece = -1;
        this.dragStart = null;
        this.dragCurrent = null;
        this.dragMin = 0;
        this.dragMax = 0;
        this.game.renderer.highlightedPiece = -1;
    }
}

// ============================================
// Main Game Class
// ============================================

class RushHourGame {
    constructor() {
        this.state = new GameState();
        this.canvas = document.getElementById('game-canvas');
        this.renderer = new GameRenderer(this.canvas);
        this.inputHandler = new InputHandler(this.canvas, this);

        this.board = null;
        this.currentLevelIndex = 0;
        this.moveCount = 0;
        this.moveHistory = [];
        this.isAnimating = false;
        this.isSolved = false;

        this.setupUI();
        this.showScreen('menu-screen');
        this.updateProgressDisplay();
    }

    setupUI() {
        // Menu buttons
        document.getElementById('btn-play').addEventListener('click', () => this.startGame());
        document.getElementById('btn-levels').addEventListener('click', () => this.showLevelSelect());
        document.getElementById('btn-how-to-play').addEventListener('click', () => this.showModal('howto-modal'));

        // Level screen
        document.getElementById('btn-back-menu').addEventListener('click', () => this.showScreen('menu-screen'));
        this.populateLevelGrid();

        // Game controls
        document.getElementById('btn-menu').addEventListener('click', () => this.showModal('pause-modal'));
        document.getElementById('btn-undo').addEventListener('click', () => this.undo());
        document.getElementById('btn-reset').addEventListener('click', () => this.reset());
        document.getElementById('btn-hint').addEventListener('click', () => this.showHint());

        // Pause modal
        document.getElementById('btn-resume').addEventListener('click', () => this.hideModal('pause-modal'));
        document.getElementById('btn-restart').addEventListener('click', () => {
            this.hideModal('pause-modal');
            this.reset();
        });
        document.getElementById('btn-select-level').addEventListener('click', () => {
            this.hideModal('pause-modal');
            this.showLevelSelect();
        });
        document.getElementById('btn-main-menu').addEventListener('click', () => {
            this.hideModal('pause-modal');
            this.showScreen('menu-screen');
        });

        // Victory modal
        document.getElementById('btn-replay').addEventListener('click', () => {
            this.hideModal('victory-modal');
            this.reset();
        });
        document.getElementById('btn-next-level').addEventListener('click', () => {
            this.hideModal('victory-modal');
            this.nextLevel();
        });

        // How to play modal
        document.getElementById('btn-close-howto').addEventListener('click', () => this.hideModal('howto-modal'));
        document.getElementById('btn-got-it').addEventListener('click', () => this.hideModal('howto-modal'));
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById(screenId).classList.add('active');

        if (screenId === 'game-screen' && this.board) {
            // Ensure canvas is properly sized when showing game screen
            setTimeout(() => {
                this.renderer.setupCanvas();
                this.renderer.setBoard(this.board);
            }, 50);
        }
    }

    showModal(modalId) {
        document.getElementById(modalId).classList.add('active');
    }

    hideModal(modalId) {
        document.getElementById(modalId).classList.remove('active');
    }

    updateProgressDisplay() {
        const currentLevel = this.state.currentLevel + 1;
        const totalLevels = LEVELS.length;
        document.getElementById('progress-text').textContent = `Level ${currentLevel} / ${totalLevels}`;
        document.getElementById('progress-fill').style.width = `${(currentLevel / totalLevels) * 100}%`;
    }

    populateLevelGrid() {
        const grid = document.getElementById('level-grid');
        grid.innerHTML = '';

        for (let i = 0; i < LEVELS.length; i++) {
            const btn = document.createElement('button');
            btn.className = 'level-btn';
            btn.innerHTML = `
                <span class="level-num">${i + 1}</span>
                <span class="stars">${this.getStarDisplay(i)}</span>
            `;

            if (this.state.completedLevels.includes(i)) {
                btn.classList.add('completed');
            } else if (i === this.state.currentLevel) {
                btn.classList.add('current');
            } else if (!this.state.isLevelUnlocked(i)) {
                btn.classList.add('locked');
            }

            btn.addEventListener('click', () => {
                if (this.state.isLevelUnlocked(i)) {
                    this.loadLevel(i);
                    this.showScreen('game-screen');
                }
            });

            grid.appendChild(btn);
        }
    }

    getStarDisplay(levelIndex) {
        const stars = this.state.getStars(levelIndex);
        return '★'.repeat(stars) + '☆'.repeat(3 - stars);
    }

    startGame() {
        this.loadLevel(this.state.currentLevel);
        this.showScreen('game-screen');
    }

    showLevelSelect() {
        this.populateLevelGrid();
        this.showScreen('level-screen');
    }

    loadLevel(levelIndex) {
        if (levelIndex < 0 || levelIndex >= LEVELS.length) return;

        this.currentLevelIndex = levelIndex;
        const levelData = LEVELS[levelIndex];

        this.board = new Board(levelData.desc);
        this.moveCount = 0;
        this.moveHistory = [];
        this.isSolved = false;

        // Update UI
        document.getElementById('current-level').textContent = levelIndex + 1;
        document.getElementById('move-count').textContent = '0';
        document.getElementById('optimal-moves').textContent = `/ ${levelData.optimal}`;
        document.getElementById('btn-undo').disabled = true;

        this.renderer.setBoard(this.board);
    }

    makeMove(pieceIndex, steps) {
        if (this.isSolved || this.isAnimating) return;

        // Save state for undo
        this.moveHistory.push({
            piece: pieceIndex,
            steps: steps
        });

        // Execute move
        this.board.doMove(pieceIndex, steps);

        // Update move count
        this.moveCount++;
        document.getElementById('move-count').textContent = this.moveCount;
        document.getElementById('btn-undo').disabled = false;

        // Animate and render
        this.animateMove(pieceIndex, () => {
            this.renderer.render();

            // Check win condition
            if (this.board.isSolved()) {
                this.onLevelComplete();
            }
        });
    }

    animateMove(pieceIndex, callback) {
        this.isAnimating = true;
        const piece = this.board.pieces[pieceIndex];
        const targetPosition = piece.position;

        // Initialize display position if needed
        if (piece.displayPosition === undefined) {
            piece.displayPosition = targetPosition;
        }

        const startTime = performance.now();
        const startPosition = piece.displayPosition;

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / CONFIG.ANIMATION_DURATION, 1);

            // Ease out quad
            const eased = 1 - (1 - progress) * (1 - progress);

            piece.displayPosition = startPosition + (targetPosition - startPosition) * eased;
            this.renderer.render();

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                piece.displayPosition = targetPosition;
                this.isAnimating = false;
                if (callback) callback();
            }
        };

        requestAnimationFrame(animate);
    }

    undo() {
        if (this.moveHistory.length === 0 || this.isSolved) return;

        const lastMove = this.moveHistory.pop();

        // Reverse the move
        this.board.doMove(lastMove.piece, -lastMove.steps);

        // Update the piece's display position for animation
        const piece = this.board.pieces[lastMove.piece];
        const previousDisplayPos = piece.displayPosition;
        piece.displayPosition = previousDisplayPos; // Keep old display position

        // Update count
        this.moveCount--;
        document.getElementById('move-count').textContent = this.moveCount;
        document.getElementById('btn-undo').disabled = this.moveHistory.length === 0;

        // Animate
        this.animateMove(lastMove.piece, () => {
            this.renderer.render();
        });
    }

    reset() {
        this.loadLevel(this.currentLevelIndex);
    }

    showHint() {
        // Simple hint: highlight the primary piece and exit
        const primary = this.board.pieces[0];
        this.renderer.highlightedPiece = 0;
        this.renderer.render();

        // Flash the exit arrow
        const exitArrow = document.querySelector('.exit-arrow');
        exitArrow.style.color = '#ffd700';
        exitArrow.style.transform = 'scale(1.5)';

        setTimeout(() => {
            this.renderer.highlightedPiece = -1;
            this.renderer.render();
            exitArrow.style.color = '';
            exitArrow.style.transform = '';
        }, 1500);
    }

    onLevelComplete() {
        this.isSolved = true;

        const levelData = LEVELS[this.currentLevelIndex];
        const stars = this.state.completeLevel(this.currentLevelIndex, this.moveCount, levelData.optimal);

        // Update progress
        this.updateProgressDisplay();
        this.populateLevelGrid();

        // Show victory modal after a short delay
        setTimeout(() => {
            document.getElementById('victory-moves').textContent = this.moveCount;
            document.getElementById('victory-optimal').textContent = levelData.optimal;

            // Update stars display
            const starContainer = document.getElementById('star-rating');
            const starElements = starContainer.querySelectorAll('.star');
            starElements.forEach((star, i) => {
                star.classList.toggle('filled', i < stars);
            });

            // Hide next button if on last level
            const nextBtn = document.getElementById('btn-next-level');
            nextBtn.style.display = this.currentLevelIndex >= LEVELS.length - 1 ? 'none' : '';

            this.showModal('victory-modal');
            this.createConfetti();
        }, 500);
    }

    nextLevel() {
        if (this.currentLevelIndex < LEVELS.length - 1) {
            this.loadLevel(this.currentLevelIndex + 1);
        }
    }

    createConfetti() {
        const confettiContainer = document.querySelector('.confetti');
        confettiContainer.innerHTML = '';

        const colors = ['#c94c4c', '#4a7c3f', '#d4a847', '#7b4b8a', '#6688aa'];

        for (let i = 0; i < 50; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            piece.style.left = `${Math.random() * 100}%`;
            piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            piece.style.animationDelay = `${Math.random() * 0.5}s`;
            piece.style.animationDuration = `${2 + Math.random() * 2}s`;
            confettiContainer.appendChild(piece);
        }

        // Clean up after animation
        setTimeout(() => {
            confettiContainer.innerHTML = '';
        }, 4000);
    }
}

// ============================================
// Initialize Game on Load
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    window.game = new RushHourGame();
});

// Prevent default touch behaviors that interfere with game
document.addEventListener('touchmove', (e) => {
    if (e.target.closest('#game-canvas')) {
        e.preventDefault();
    }
}, { passive: false });

// Handle visibility changes (pause when tab is hidden)
document.addEventListener('visibilitychange', () => {
    if (document.hidden && window.game && !window.game.isSolved) {
        // Game could auto-pause here if needed
    }
});
