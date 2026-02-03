// ==========================================
// 📊 MODULE: CHARTS
// Tạo & cập nhật tất cả biểu đồ
// ==========================================

// Cập nhật tất cả biểu đồ
function updateCharts() {
    updateGoldChart();
    updateKillChart();
    updateEarlyGameChart();
    updateMonstersChart();
    updateCsExpChart();
    updateWinRateDisplay();
    updateFeatureImportanceChart();
}

// 📈 Biểu đồ: Chênh lệch vàng vs tỷ lệ thắng
function updateGoldChart() {
    const bins = createBins('blueGoldDiff', 5);
    const ctx = document.getElementById('goldChart').getContext('2d');

    if (charts.gold) charts.gold.destroy();

    charts.gold = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: bins.labels.map(v => v === '0-1000' ? '0-1k' : v.replace('1000', '1k').replace('2000', '2k').replace('3000', '3k').replace('4000', '4k')),
            datasets: [{
                label: 'Tỷ Lệ Thắng Đội Xanh (%)',
                data: bins.winRates,
                backgroundColor: 'rgba(3, 151, 171, 0.7)',
                borderColor: '#0397ab',
                borderWidth: 2,
                borderRadius: 6,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { callback: (v) => v + '%' }
                }
            }
        }
    });
}

// 📈 Biểu đồ: Tiêu diệt
function updateKillChart() {
    const blueKillWins = filteredData
        .filter(m => m.blueKills >= 0 && m.blueKills <= 15)
        .reduce((acc, m) => {
            acc[m.blueKills] = acc[m.blueKills] || { wins: 0, total: 0 };
            acc[m.blueKills].total++;
            if (m.blueWins === 1) acc[m.blueKills].wins++;
            return acc;
        }, {});

    const kills = Object.keys(blueKillWins).map(Number).sort((a, b) => a - b);
    const ctx = document.getElementById('killChart').getContext('2d');

    if (charts.kill) charts.kill.destroy();

    charts.kill = new Chart(ctx, {
        type: 'line',
        data: {
            labels: kills.map(k => k + ' tiêu diệt'),
            datasets: [{
                label: 'Tỷ Lệ Thắng (%)',
                data: kills.map(k => ((blueKillWins[k].wins / blueKillWins[k].total) * 100).toFixed(1)),
                borderColor: '#0abb8f',
                backgroundColor: 'rgba(10, 187, 143, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#0abb8f',
                pointBorderColor: '#fff',
                pointRadius: 4,
                pointHoverRadius: 6,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { callback: (v) => v + '%' }
                }
            }
        }
    });
}

// 📈 Biểu đồ: Giai đoạn sớm
function updateEarlyGameChart() {
    const blueFirstBlood = filteredData
        .filter(m => m.blueFirstBlood !== undefined)
        .reduce((acc, m) => {
            acc[m.blueFirstBlood] = acc[m.blueFirstBlood] || { wins: 0, total: 0 };
            acc[m.blueFirstBlood].total++;
            if (m.blueWins === 1) acc[m.blueFirstBlood].wins++;
            return acc;
        }, {});

    const ctx = document.getElementById('earlyGameChart').getContext('2d');

    if (charts.earlyGame) charts.earlyGame.destroy();

    const fbRate = (blueFirstBlood[1] ? (blueFirstBlood[1].wins / blueFirstBlood[1].total * 100).toFixed(1) : 0);
    const noFbRate = (blueFirstBlood[0] ? (blueFirstBlood[0].wins / blueFirstBlood[0].total * 100).toFixed(1) : 0);

    charts.earlyGame = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['First Blood Đội Xanh', 'Không Có First Blood'],
            datasets: [{
                data: [fbRate, 100 - fbRate],
                backgroundColor: ['#0397ab', '#1a3a52'],
                borderColor: ['#0abb8f', '#ff9500'],
                borderWidth: 2,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom', labels: { padding: 15 } },
                tooltip: {
                    callbacks: {
                        label: (ctx) => {
                            const label = ctx.label || '';
                            const value = (ctx.raw || 0).toFixed(1);
                            return label + ': ' + value + '%';
                        }
                    }
                }
            }
        }
    });
}

// 📈 Biểu đồ: Quái vật
function updateMonstersChart() {
    const dragonStats = filteredData
        .filter(m => m.blueDragons >= 0 && m.blueDragons <= 3)
        .reduce((acc, m) => {
            acc[m.blueDragons] = acc[m.blueDragons] || { wins: 0, total: 0 };
            acc[m.blueDragons].total++;
            if (m.blueWins === 1) acc[m.blueDragons].wins++;
            return acc;
        }, {});

    const dragons = Object.keys(dragonStats).map(Number).sort((a, b) => a - b);
    const ctx = document.getElementById('monstersChart').getContext('2d');

    if (charts.monsters) charts.monsters.destroy();

    charts.monsters = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: dragons.map(d => d === 0 ? 'Không' : d + (d === 1 ? ' con' : ' con') + ' Rồng'),
            datasets: [{
                label: 'Tỷ Lệ Thắng (%)',
                data: dragons.map(d => ((dragonStats[d].wins / dragonStats[d].total) * 100).toFixed(1)),
                backgroundColor: 'rgba(255, 149, 0, 0.7)',
                borderColor: '#ff9500',
                borderWidth: 2,
                borderRadius: 6,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { callback: (v) => v + '%' }
                }
            }
        }
    });
}

// 📈 Biểu đồ: CS & Kinh nghiệm
function updateCsExpChart() {
    const blueCSBins = createBins('blueCSPerMin', 8);
    const ctx = document.getElementById('csExpChart').getContext('2d');

    if (charts.csExp) charts.csExp.destroy();

    charts.csExp = new Chart(ctx, {
        type: 'line',
        data: {
            labels: blueCSBins.labels.map(v => v.replace('0-2', '0-2').replace('2-4', '2-4')),
            datasets: [{
                label: 'Tỷ Lệ Thắng (%)',
                data: blueCSBins.winRates,
                borderColor: '#0abb8f',
                backgroundColor: 'rgba(10, 187, 143, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#0abb8f',
                pointBorderColor: '#fff',
                pointRadius: 4,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { callback: (v) => v + '%' }
                }
            }
        }
    });
}

// 📈 Cập nhật hiển thị tỷ lệ thắng
function updateWinRateDisplay() {
    const total = filteredData.length;
    const blueWins = filteredData.filter(m => m.blueWins === 1).length;
    const redWins = total - blueWins;

    document.getElementById('blueWinChart').textContent = blueWins;
    document.getElementById('redWinChart').textContent = redWins;
    document.getElementById('blueWinCount').textContent = blueWins + ' trận thắng';
    document.getElementById('redWinCount').textContent = redWins + ' trận thắng';
}

// 📊 Biểu đồ: Feature Importance
function updateFeatureImportanceChart() {
    const features = {
        'Chênh Lệch Vàng': 'blueGoldDiff',
        'Tiêu Diệt': 'blueKills',
        'CS Mỗi Phút': 'blueCSPerMin',
        'First Blood': 'blueFirstBlood',
        'Rồng': 'blueDragons',
    };

    const correlations = Object.entries(features).map(([name, field]) => ({
        name,
        corr: Math.abs(calculateCorrelation(field))
    })).sort((a, b) => b.corr - a.corr);

    const labels = correlations.map(f => f.name);
    const percentages = correlations.map(f => (f.corr * 100).toFixed(0));

    const ctx = document.getElementById('featureImportanceChart');
    if (!ctx) return;

    if (charts.featureImportance) charts.featureImportance.destroy();

    charts.featureImportance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Tầm Quan Trọng (%)',
                data: percentages,
                backgroundColor: [
                    'rgba(3, 151, 171, 0.8)',
                    'rgba(10, 187, 143, 0.8)',
                    'rgba(255, 149, 0, 0.8)',
                    'rgba(233, 69, 96, 0.8)',
                    'rgba(150, 95, 240, 0.8)',
                ],
                borderColor: [
                    '#0397ab',
                    '#0abb8f',
                    '#ff9500',
                    '#e94560',
                    '#965ff0',
                ],
                borderWidth: 2,
                borderRadius: 6,
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { callback: (v) => v + '%' }
                }
            }
        }
    });
}
