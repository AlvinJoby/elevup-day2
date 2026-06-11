(function () {
    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6],
    ];

    const getEmptyIndices = (board) =>
        board.map((cell, idx) => (cell ? null : idx)).filter((idx) => idx !== null);

    const beginnerAI = (board) => {
        const available = getEmptyIndices(board);
        if (!available.length) return undefined;
        const randomIndex = Math.floor(Math.random() * available.length);
        return available[randomIndex];
    };

    const findWinningMove = (board, player) => {
        for (const combo of winPatterns) {
            const [a, b, c] = combo;
            const values = [board[a], board[b], board[c]];
            if (values.filter((val) => val === player).length === 2 && values.includes(null)) {
                return combo[values.indexOf(null)];
            }
        }
        return null;
    };

    const mediumAI = (board, computerPlayer, humanPlayer) => {
        const winningMove = findWinningMove(board, computerPlayer);
        if (winningMove !== null) return winningMove;

        const blockMove = findWinningMove(board, humanPlayer);
        if (blockMove !== null) return blockMove;

        if (!board[4]) return 4;

        const corners = [0, 2, 6, 8].filter((idx) => !board[idx]);
        if (corners.length) return corners[Math.floor(Math.random() * corners.length)];

        return beginnerAI(board);
    };

    const minimax = (board, depth, isMaximizing, computerPlayer, humanPlayer) => {
        const score = evaluateScore(board, depth, computerPlayer, humanPlayer);
        if (score !== null) return score;

        const moves = getEmptyIndices(board);

        if (isMaximizing) {
            let bestScore = -Infinity;
            for (const idx of moves) {
                board[idx] = computerPlayer;
                bestScore = Math.max(
                    bestScore,
                    minimax(board, depth + 1, false, computerPlayer, humanPlayer),
                );
                board[idx] = null;
            }
            return bestScore;
        }

        let bestScore = Infinity;
        for (const idx of moves) {
            board[idx] = humanPlayer;
            bestScore = Math.min(
                bestScore,
                minimax(board, depth + 1, true, computerPlayer, humanPlayer),
            );
            board[idx] = null;
        }
        return bestScore;
    };

    const evaluateScore = (board, depth, computerPlayer, humanPlayer) => {
        for (const [a, b, c] of winPatterns) {
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                if (board[a] === computerPlayer) return 10 - depth;
                if (board[a] === humanPlayer) return depth - 10;
            }
        }
        return board.every(Boolean) ? 0 : null;
    };

    const advancedAI = (board, computerPlayer, humanPlayer) => {
        let bestScore = -Infinity;
        let bestMove;

        for (const idx of getEmptyIndices(board)) {
            board[idx] = computerPlayer;
            const score = minimax(board, 0, false, computerPlayer, humanPlayer);
            board[idx] = null;

            if (score > bestScore) {
                bestScore = score;
                bestMove = idx;
            }
        }

        return bestMove ?? beginnerAI(board);
    };

    window.TicTacToeAI = {
        beginner: beginnerAI,
        medium: mediumAI,
        advanced: advancedAI,
    };
})();
