// ==========================================
// 📋 MODULE: UI & TABLE
// Cập nhật bảng & giao diện người dùng
// ==========================================

// Cập nhật bảng trận đấu
function updateMatchTable() {
    const tbody = document.getElementById('matchesTable');
    const displayMatches = filteredData.slice(0, 50);

    if (displayMatches.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem;">Không có dữ liệu để hiển thị</td></tr>';
        return;
    }

    tbody.innerHTML = displayMatches.map((match, idx) => `
        <tr style="border-bottom: 1px solid rgba(3, 151, 171, 0.1);">
            <td style="padding: 0.8rem;">#${idx + 1}</td>
            <td style="text-align: center; color: ${match.blueWins ? '#0abb8f' : '#e94560'};">
                ${match.blueWins ? '🟦 Xanh' : '🟥 Đỏ'}
            </td>
            <td style="text-align: center;">${Math.abs(match.blueGoldDiff || 0).toLocaleString('vi-VN')}</td>
            <td style="text-align: center;">${match.blueKills || 0}</td>
            <td style="text-align: center;">${match.blueFirstBlood ? '✓' : '-'}</td>
            <td style="text-align: center;">${(match.blueCSPerMin || 0).toFixed(1)}</td>
        </tr>
    `).join('');
}

// Cập nhật danh sách yếu tố ảnh hưởng chính
function updateFeatureImportance() {
    const features = {
        'Chênh Lệch Vàng': 'blueGoldDiff',
        'Tiêu Diệt': 'blueKills',
        'CS Mỗi Phút': 'blueCSPerMin',
        'First Blood': 'blueFirstBlood',
        'Rồng': 'blueDragons',
        'Thế Lực': 'blueTowersDestroyed',
    };

    const correlations = {};
    Object.keys(features).forEach(name => {
        correlations[name] = Math.abs(calculateCorrelation(features[name]));
    });

    const sorted = Object.entries(correlations)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    const maxCorr = Math.max(...sorted.map(s => s[1]));

    const html = sorted.map(([name, corr]) => `
        <div class="feature-item">
            <div class="feature-name">${name}</div>
            <div class="feature-bar">
                <div class="feature-bar-fill" style="width: ${(corr / maxCorr * 100).toFixed(0)}%;"></div>
            </div>
            <div class="feature-score">${(corr * 100).toFixed(0)}%</div>
        </div>
    `).join('');

    document.getElementById('featureList').innerHTML = html;
}
