const crypto = require('crypto');

function generateMouseEventsForChallenge(params) {
    const {
        answerIndex = 0,
        isWaveOne = true,
        startBtnBBox,
        rightArrowBBox,
        submitBtnBBox
    } = params;

    const events = [];
    let currentTime = 980 + Math.random() * 650;

    const addEvent = (type, x, y, dt = 0) => {
        currentTime += dt || (34 + Math.random() * 78);
        events.push({ t: Math.floor(currentTime), type, x: Math.round(x), y: Math.round(y) });
    };

    const randCenter = (box) => ({
        x: box.x + box.w / 2 + (Math.random() - 0.5) * 6,   // ±3 px from center
        y: box.y + box.h / 2 + (Math.random() - 0.5) * 6
    });

    const humanMove = (x1, y1, x2, y2) => {
        const startX = events.length ? events[events.length - 1].x : x1;
        const startY = events.length ? events[events.length - 1].y : y1;

        const dx = x2 - startX;
        const dy = y2 - startY;
        const distance = Math.sqrt(dx*dx + dy*dy);

        let steps = Math.max(6, Math.floor(distance * 0.072) + Math.floor(Math.random() * 5));

        const cp1x = startX + dx * (0.34 + Math.random() * 0.23);
        const cp1y = startY + dy * (0.10 + Math.random() * 0.16);
        const cp2x = startX + dx * (0.69 + Math.random() * 0.21);
        const cp2y = startY + dy * (0.71 + Math.random() * 0.21);

        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            let x = Math.pow(1-t,3)*startX + 3*Math.pow(1-t,2)*t*cp1x + 3*(1-t)*Math.pow(t,2)*cp2x + Math.pow(t,3)*x2;
            let y = Math.pow(1-t,3)*startY + 3*Math.pow(1-t,2)*t*cp1y + 3*(1-t)*Math.pow(t,2)*cp2y + Math.pow(t,3)*y2;

            const noise = (t > 0.72) ? Math.sin(t * 16) * (2.5 * (t - 0.72)) + (Math.random() - 0.5) * 1.5 
                                    : (Math.random() - 0.5) * 0.85;

            x += noise * 0.55;
            y += noise * 0.6 + (Math.random() - 0.5) * 1.05;

            const speedFactor = (t < 0.4) ? 0.75 : (t > 0.78 ? 1.32 : 1.0);
            const dt = (1380 / steps) * speedFactor * (0.78 + Math.random() * 1.45);

            addEvent(0, x, y, dt);
        }
    };

    // 4 Cases
    if (answerIndex === 0 && isWaveOne) {
        const startP = randCenter(startBtnBBox);
        const endP = randCenter(submitBtnBBox);
        humanMove(startP.x, startP.y, endP.x, endP.y);

    } else if (answerIndex > 0 && isWaveOne) {
        const startP = randCenter(startBtnBBox);
        const arrowP = randCenter(rightArrowBBox);
        const submitP = randCenter(submitBtnBBox);

        humanMove(startP.x, startP.y, arrowP.x, arrowP.y);

        for (let i = 0; i < answerIndex; i++) {
            const cx = arrowP.x + (Math.random() - 0.5) * 9;
            const cy = arrowP.y + (Math.random() - 0.5) * 8;
            addEvent(0, cx, cy, 58);
            addEvent(1, cx, cy, 39);
            addEvent(2, cx, cy, 76);
            currentTime += 140 + Math.random() * 120;
        }

        humanMove(arrowP.x, arrowP.y, submitP.x, submitP.y);

    } else if (answerIndex === 0 && !isWaveOne) {
        const startP = randCenter(submitBtnBBox);
        const endP = randCenter(submitBtnBBox);
        humanMove(startP.x, startP.y, endP.x, endP.y);   // small natural move

    } else {
        const startP = randCenter(submitBtnBBox);
        const arrowP = randCenter(rightArrowBBox);
        const submitP = randCenter(submitBtnBBox);

        humanMove(startP.x, startP.y, arrowP.x, arrowP.y);

        for (let i = 0; i < answerIndex; i++) {
            const cx = arrowP.x + (Math.random() - 0.5) * 9;
            const cy = arrowP.y + (Math.random() - 0.5) * 8;
            addEvent(0, cx, cy, 58);
            addEvent(1, cx, cy, 39);
            addEvent(2, cx, cy, 76);
            currentTime += 140 + Math.random() * 120;
        }

        humanMove(arrowP.x, arrowP.y, submitP.x, submitP.y);
    }

    // Final click on last point
    const last = events[events.length - 1];
    addEvent(1, last.x, last.y, 44);
    addEvent(2, last.x, last.y, 81);

    const bioObj = {
        mouse: events.map(e => [e.t, e.x, e.y, e.type]),
        start: events[0].t,
        end: events[events.length - 1].t,
        clicks: answerIndex + 1,
        width: 400,
        height: 450
    };

    const bio = Buffer.from(JSON.stringify(bioObj)).toString('base64');

    return {
        success: true,
        bio,
        events: events.map(e => ({ t: e.t, type: e.type, x: e.x, y: e.y })),
        stats: {
            totalEvents: events.length,
            duration: events[events.length - 1].t,
            clicks: answerIndex + 1
        }
    };
}

module.exports = { generateMouseEventsForChallenge };