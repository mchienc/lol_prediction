// ==========================================
// 🎮 MODULE: PREDICTION & SAMPLE SCENARIOS
// Dự báo real-time & sample scenarios
// ==========================================

// Tải sample scenario
function loadSample(scenario) {
    let goldDiff, kills, cs, firstBlood, dragons;

    switch(scenario) {
        case 'stomp_win':
            goldDiff = 2500;
            kills = 7;
            cs = 8.0;
            firstBlood = 1;
            dragons = 2;
            break;
        case 'win':
            goldDiff = 1200;
            kills = 5;
            cs = 6.5;
            firstBlood = 1;
            dragons = 1;
            break;
        case 'balanced':
            goldDiff = 300;
            kills = 4;
            cs = 5.5;
            firstBlood = 1;
            dragons = 0;
            break;
        case 'lose':
            goldDiff = -600;
            kills = 2;
            cs = 4.5;
            firstBlood = 0;
            dragons = 0;
            break;
        case 'stomp_lose':
            goldDiff = -2000;
            kills = 1;
            cs = 3.0;
            firstBlood = 0;
            dragons = 0;
            break;
        default:
            return;
    }

    // Điền giá trị vào form
    document.getElementById('predGoldDiff').value = goldDiff;
    document.getElementById('predKills').value = kills;
    document.getElementById('predCS').value = cs;
    document.getElementById('predFirstBlood').value = firstBlood;
    document.getElementById('predDragons').value = dragons;

    // Clear result cũ
    document.getElementById('predictionResultBox').style.display = 'none';
    
    // Gọi hàm dự báo
    setTimeout(() => predictMatch(), 50);

    console.log(`📊 Đã tải sample: ${scenario}`);
}

// Dự báo trận đấu real-time
function predictMatch() {
    const goldDiff = parseFloat(document.getElementById('predGoldDiff').value) || 0;
    const kills = parseFloat(document.getElementById('predKills').value) || 0;
    const cs = parseFloat(document.getElementById('predCS').value) || 0;
    const firstBlood = parseFloat(document.getElementById('predFirstBlood').value) || 0;
    const dragons = parseFloat(document.getElementById('predDragons').value) || 0;

    // Tính điểm dự báo (Scoring Model - Logistic-like)
    const baseScore = 50;
    
    let score = baseScore;
    score += (goldDiff / 100) * 0.35;
    score += (kills * 5) * 0.25;
    score += (cs * 3) * 0.20;
    score += (firstBlood * 12) * 0.12;
    score += (dragons * 4) * 0.08;

    const winPercent = Math.max(0, Math.min(100, score));

    // Xác định trạng thái
    let winStatus = '';
    let summary = '';
    
    if (winPercent >= 80) {
        winStatus = '🟢 Gần Chắc Chắn Thắng';
        summary = `Bạn có lợi thế rõ rệt! Với chênh vàng +${goldDiff}, ${kills} tiêu diệt, và CS ${cs}/phút, đội Xanh sẽ thắng hầu hết các trận. Tránh tự mãn và hoàn thành game là chính.`;
    } else if (winPercent >= 60) {
        winStatus = '🟡 Có Khả Năng Thắng';
        summary = `Bạn có lợi thế tuy nhưng không quá rõ ràng. Cần phát triển lợi thế bằng cách farm tốt, tránh die không cần thiết, và thực hiện các mục tiêu (Baron, inhibitor) để kết thúc trò chơi.`;
    } else if (winPercent >= 40) {
        winStatus = '🟠 Sít Sao / Khó Khăn';
        summary = `Trận đấu sít sao! Hai đội tương đương. Bạn cần tập trung vào farm sạch hơn, lấy các mục tiêu nhỏ (dragon, tower), và chờ đợi sai lầm của đối thủ. Teamfight kỹ lưỡng là chìa khóa.`;
    } else {
        winStatus = '🔴 Khó Thắng';
        summary = `Bạn đang thua! Đối thủ có lợi thế vàng, kill, hoặc cấp độ. Cần chơi thận trọng, farm an toàn, tránh giao tranh không cần thiết. Hãy hy vọng đối phương làm lỗi hoặc farm tệ hơn để lật ngược tình thế.`;
    }

    // Tính toán feature importance cho dự báo này
    const featureScores = {
        'Chênh Lệch Vàng': Math.abs(goldDiff / 100 * 0.35),
        'Tiêu Diệt': Math.abs(kills * 5 * 0.25),
        'CS Mỗi Phút': Math.abs(cs * 3 * 0.20),
        'First Blood': Math.abs(firstBlood * 12 * 0.12),
        'Rồng': Math.abs(dragons * 4 * 0.08),
    };

    // Hiển thị kết quả
    document.getElementById('predWinPercent').textContent = winPercent.toFixed(0) + '%';
    document.getElementById('predWinStatus').textContent = winStatus;
    document.getElementById('predSummary').textContent = summary;

    // Hiển thị feature list
    const sortedFeatures = Object.entries(featureScores)
        .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))
        .slice(0, 3);

    const featureHTML = sortedFeatures.map(([name, score]) => `
        <div class="feature-item">
            <div class="feature-name">${name}</div>
            <div class="feature-bar">
                <div class="feature-bar-fill" style="width: ${Math.min(100, Math.abs(score) * 3)}%;"></div>
            </div>
            <div class="feature-score">${score.toFixed(1)}</div>
        </div>
    `).join('');

    document.getElementById('predFeatureList').innerHTML = featureHTML;
    document.getElementById('predictionResultBox').style.display = 'block';

    // Cuộn đến kết quả
    setTimeout(() => {
        document.getElementById('predictionResultBox').scrollIntoView({ behavior: 'smooth' });
    }, 100);

    console.log(`🔮 Dự báo: ${winPercent.toFixed(1)}% thắng`);
}
