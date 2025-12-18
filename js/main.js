// 自定义JavaScript文件
// 页面加载完成后执行
$(document).ready(function() {
    // 轮播图控制
    const carousel = new bootstrap.Carousel(document.getElementById('carouselExampleIndicators'), {
        interval: 5000,
        pause: 'hover'
    });

    // 搜索功能
    $('.search-btn').click(function() {
        const searchText = $('.search-input').val().trim();
        if (searchText) {
            alert('搜索：' + searchText);
            // 这里可以添加实际的搜索逻辑
        }
    });

    // 分类标签点击效果
    $('.category-tag').click(function(e) {
        e.preventDefault();
        $('.category-tag').removeClass('active');
        $(this).addClass('active');
        const category = $(this).text();
        alert('切换到' + category + '分类');
        // 这里可以添加实际的分类筛选逻辑
    });

    // 平滑滚动
    $('a[href^="#"]').click(function(e) {
        e.preventDefault();
        const target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').stop().animate({
                scrollTop: target.offset().top
            }, 1000);
        }
    });

    // 视频卡片悬停效果
    $('.video-card').hover(function() {
        $(this).find('.video-title').css('color', '#dc3545');
    }, function() {
        $(this).find('.video-title').css('color', '#000');
    });
});
