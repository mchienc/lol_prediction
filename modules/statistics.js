// ==========================================
// 📊 MODULE: STATISTICS & CALCULATIONS
// Tính toán correlation, stats, bins
// ==========================================

// Tính hệ số tương quan (tương tự Pearson)
function calculateCorrelation(feature) {
    if (filteredData.length === 0) return 0;

    const values = filteredData.map(m => m[feature] || 0);
    const wins = filteredData.map(m => m.blueWins);

    const meanValues = values.reduce((a, b) => a + b) / values.length;
    const meanWins = wins.reduce((a, b) => a + b) / wins.length;

    let numerator = 0;
    let denominatorValues = 0;
    let denominatorWins = 0;

    for (let i = 0; i < values.length; i++) {
        const dV = values[i] - meanValues;
        const dW = wins[i] - meanWins;
        numerator += dV * dW;
        denominatorValues += dV * dV;
        denominatorWins += dW * dW;
    }

    const denominator = Math.sqrt(denominatorValues * denominatorWins);
    return denominator === 0 ? 0 : numerator / denominator;
}

// Tạo nhóm dữ liệu (binning)
function createBins(feature, binCount) {
    const values = filteredData.map(m => m[feature] || 0);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const binSize = (max - min) / binCount;

    const bins = {};
    for (let i = 0; i < binCount; i++) {
        const start = min + i * binSize;
        const end = start + binSize;
        bins[i] = { wins: 0, total: 0, range: [start, end] };
    }

    filteredData.forEach(match => {
        const val = match[feature] || 0;
        const binIdx = Math.floor((val - min) / binSize);
        const idx = Math.min(binIdx, binCount - 1);
        bins[idx].total++;
        if (match.blueWins === 1) bins[idx].wins++;
    });

    return {
        labels: Object.values(bins).map(b =>
            `${b.range[0].toFixed(0)}-${b.range[1].toFixed(0)}`
        ),
        winRates: Object.values(bins).map(b =>
            b.total === 0 ? 0 : ((b.wins / b.total) * 100).toFixed(1)
        ),
    };
}

// Cập nhật thống kê
function updateStats() {
    const total = filteredData.length;
    const blueWins = filteredData.filter(m => m.blueWins === 1).length;
    const redWins = total - blueWins;
    const blueWinRate = ((blueWins / total) * 100).toFixed(1);

    // Chênh lệch vàng
    const avgGoldDiff = (
        filteredData.reduce((sum, m) => sum + (m.blueGoldDiff || 0), 0) / total
    ).toFixed(0);

    // Tìm yếu tố ảnh hưởng nhất
    const correlations = {
        'Chênh Lệch Vàng': calculateCorrelation('blueGoldDiff'),
        'Tiêu Diệt Xanh': calculateCorrelation('blueKills'),
        'CS Xanh': calculateCorrelation('blueCSPerMin'),
        'First Blood': calculateCorrelation('blueFirstBlood'),
    };

    const topFactor = Object.keys(correlations).reduce((a, b) =>
        Math.abs(correlations[a]) > Math.abs(correlations[b]) ? a : b
    );

    // Cập nhật DOM
    document.getElementById('dataCount').textContent = `${total.toLocaleString('vi-VN')} trận`;
    document.getElementById('totalMatches').textContent = total.toLocaleString('vi-VN');
    document.getElementById('blueWinRate').textContent = blueWinRate + '%';
    document.getElementById('avgGoldDiff').textContent = Math.abs(parseInt(avgGoldDiff)).toLocaleString('vi-VN');
    document.getElementById('topFactor').textContent = topFactor.substring(0, 1).toUpperCase() + topFactor.substring(1);

    console.log(`📊 Cập nhật: ${blueWins}/${total} (${blueWinRate}%) thắng cho đội xanh`);
}
