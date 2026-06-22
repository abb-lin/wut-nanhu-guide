

        /* ======================================================
         * 第一层：配置与模拟数据
         * ====================================================== */

        // ========== 高德地图配置 ==========
        // 替换这里的两个值即可启用地图功能
        const AMAP_KEY = '1ecd0c65bd58b46a632b44b84fdb506f';
        const AMAP_SECRET = 'YOUR_AMAP_SECRET';

        // 更新页面上的 <script> 标签（如果需要动态加载）
        // 这里默认已在 <head> 引用，以下用于安全校验
        if (window._AMapSecurityConfig && AMAP_SECRET !== 'YOUR_AMAP_SECRET') {
            window._AMapSecurityConfig.securityJsCode = AMAP_SECRET;
        }

        // ========== AI配置（豆包API预留） ==========
        const AI_CONFIG = {
            useLLM: false,
            llmEndpoint: '',
            llmApiKey: '',
            llmModel: ''
        };

        // ========== 南湖校区中心点（高德POI精确坐标）==========
const CENTER_POS = [114.334950, 30.509565];

        // ========== 预设用户 ==========
        const USERS = {
            '2024001001': { nickname: '南湖干饭王', title: '校园该溜子', avatar: '南', checkIns: [] },
            '2024001002': { nickname: '图书馆常驻人口', title: '初来乍到', avatar: '图', checkIns: [] },
            '2024001003': { nickname: '操场卷王', title: '南湖活地图', avatar: '操', checkIns: [] }
        };

        // 默认用户（未命中预设学号时）
        const DEFAULT_USER = { nickname: '新同学', title: '初来乍到', avatar: '新', checkIns: [] };

        // ========== 地点数据（高德POI精确坐标 + 分类标签，共12个真实地标）==========
        const LOCATIONS = [
            // ===== 教学类 =====
            {
                id: 'library',
                name: '南湖图书馆',
                position: [114.333502, 30.509736],
                icon: '📚',
                category: 'teaching',
                description: '南湖校区的知识殿堂，拥有数十万册图书和丰富的电子资源。新馆宽敞明亮，是自习和小组讨论的好去处~',
                checkInBadge: '知识的海洋'
            },
            {
                id: 'teaching',
                name: '博学主楼（教学楼）',
                position: [114.334170, 30.512060],
                icon: '🏫',
                category: 'teaching',
                description: '南湖校区核心教学楼，博学主楼气势恢宏。每天上下课最热闹的地方，期末周一座难求，要占座请赶早~',
                checkInBadge: '求知殿堂'
            },
            {
                id: 'management',
                name: '管理学院',
                position: [114.331628, 30.509621],
                icon: '🏛️',
                category: 'teaching',
                description: '文荟街旁的管理学院大楼，商学院学子的大本营。学术氛围浓厚，经常举办各类讲座和活动。',
                checkInBadge: '商界精英'
            },
            {
                id: 'science',
                name: '理学院',
                position: [114.334695, 30.509022],
                icon: '🔬',
                category: 'teaching',
                description: '物理科学与技术系所在地，基础实验大楼就在附近。理工科的核心阵地~',
                checkInBadge: '科学探索者'
            },

            // ===== 生活类 =====
            {
                id: 'canteen_zhi',
                name: '智苑食堂',
                position: [114.330017, 30.510949],
                icon: '🍜',
                category: 'life',
                description: '南湖三大食堂之一，三层楼各有特色。一楼热干面、二楼小炒、三楼特色窗口都是学生心头好。干饭人冲鸭！',
                checkInBadge: '人间烟火气'
            },
            {
                id: 'canteen_yue',
                name: '越苑食堂',
                position: [114.337650, 30.508740],
                icon: '�',
                category: 'life',
                description: '越苑教工食堂，一楼还有麦当劳！位置靠近校园东侧，用餐方便快捷~',
                checkInBadge: '干饭达人'
            },
            {
                id: 'dorm_zhi',
                name: '智园宿舍区',
                position: [114.329137, 30.511037],
                icon: '🏠',
                category: 'life',
                description: '南湖学子的家——智园宿舍区。环境整洁，楼下便利店、水果店、快递点一应俱全。',
                checkInBadge: '温暖小窝'
            },
            {
                id: 'dorm_hui',
                name: '慧园宿舍区',
                position: [114.327800, 30.507835],
                icon: '🏘️',
                category: 'life',
                description: '慧园宿舍区，与智园相邻。生活配套完善，步行到食堂和操场都很近~',
                checkInBadge: '温馨家园'
            },
            {
                id: 'dorm_zhuo',
                name: '卓园',
                position: [114.335514, 30.505146],
                icon: '�',
                category: 'life',
                description: '位于校园南侧的卓园宿舍区，环境清幽，是很多同学向往的居住地。',
                checkInBadge: '安居乐业'
            },

            // ===== 运动类 =====
            {
                id: 'gym',
                name: '南湖体育馆',
                position: [114.330938, 30.505464],
                icon: '🏟️',
                category: 'sports',
                description: '综合体育馆，篮球、羽毛球、乒乓球场地齐全。营业时间8:00-21:00，评分高达4.6！',
                checkInBadge: '活力源泉'
            },
            {
                id: 'stadium_north',
                name: '北体育场',
                position: [114.329285, 30.507836],
                icon: '⚽',
                category: 'sports',
                description: '北体育场，标准400米塑胶跑道。夜跑、踢足球的好地方，7:00-22:00开放。',
                checkInBadge: '运动健将'
            },
            {
                id: 'stadium_south',
                name: '体育场',
                position: [114.328378, 30.505461],
                icon: '�',
                category: 'sports',
                description: '南区运动场，综合运动场所。傍晚来这跑步看夕阳，绝美体验！',
                checkInBadge: '追风少年'
            },

            // ===== 地标景点 =====
            {
                id: 'plaza',
                name: '博学广场',
                position: [114.333703, 30.510725],
                icon: '🎯',
                category: 'landmark',
                description: '南湖校区的标志性广场，24小时开放。连接图书馆与教学楼的中枢地带，也是同学们聚集交流的热门地点。',
                checkInBadge: '南湖地标'
            }
        ];

        // ========== 拼单数据（3条）==========
        const GROUP_ORDERS = [
            {
                id: 'go1',
                locationId: 'canteen_zhi',
                initiator: { nickname: '南湖干饭王', avatar: '南' },
                content: '帮带一杯奶茶',
                pickup: '智苑食堂',
                delivery: '智园3栋',
                status: 'pending'
            },
            {
                id: 'go2',
                locationId: 'library',
                initiator: { nickname: '图书馆常驻人口', avatar: '图' },
                content: '拼咖啡',
                pickup: '一楼咖啡厅',
                delivery: '图书馆二楼',
                status: 'pending'
            },
            {
                id: 'go3',
                locationId: 'gym',
                initiator: { nickname: '操场卷王', avatar: '操' },
                content: '拼运动饮料',
                pickup: '便利店',
                delivery: '体育馆入口',
                status: 'pending'
            }
        ];

        // ========== 小纸条数据（3条）==========
        const NOTES = [
            {
                id: 'n1',
                locationId: 'stadium_north',
                author: '匿名同学',
                content: '傍晚6点找跑步搭子，配速6分半，来的扣1',
                time: '今天 16:30'
            },
            {
                id: 'n2',
                locationId: 'library',
                author: '匿名同学',
                content: '明天下午有人一起自习吗？二楼靠窗位',
                time: '昨天'
            },
            {
                id: 'n3',
                locationId: 'canteen_zhi',
                author: '匿名同学',
                content: '寻找饭搭子！长期约晚饭，AA制',
                time: '2小时前'
            }
        ];

        // ========== 食堂特推菜单池 ==========
        const CANTEEN_MENU = [
            '麻辣香锅', '黄焖鸡米饭', '番茄牛腩面', '酸菜鱼',
            '干锅花菜', '糖醋里脊', '鱼香肉丝盖饭', '兰州拉面',
            '麻辣烫', '煲仔饭', '宫保鸡丁', '水煮鱼'
        ];

        /* ======================================================
         * 第二层：全局状态管理
         * ====================================================== */
        const AppState = {
            currentUser: null,
            currentPage: 'map',
            selectedLocation: null,
            checkInRecords: [],
            chatMessages: [],
            groupOrderChats: {},
            noteChats: {},
            weatherData: null,
            campusData: null,
            isNightMode: false
        };

        /* ======================================================
         * 第三层：工具函数
         * ====================================================== */

        // 根据昵称生成头像字（取昵称第一个字）
        function getAvatarChar(nickname) {
            if (!nickname) return '同';
            return nickname.charAt(0);
        }

        // 获取当前时间字符串（格式: YYYY-MM-DD HH:mm）
        function formatTime(date) {
            const d = date || new Date();
            const pad = n => (n < 10 ? '0' + n : n);
            return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
        }

        // 随机整数
        function getRandomInt(min, max) {
            return Math.floor(Math.random() * (max - min + 1)) + min;
        }

        // 获取时间感知问候语（用于登录欢迎和导游）
        function getGreetingByTime() {
            const hour = new Date().getHours();
            if (hour < 6)   return '这么晚还没睡吗？欢迎来到南湖的深夜时光~';
            if (hour < 9)   return '早上好！新的一天从南湖开始~';
            if (hour < 12)  return '上午好！是去图书馆还是去教室呢？';
            if (hour < 14)  return '中午好！干饭时间到了~';
            if (hour < 17)  return '下午好！今天天气怎么样，出去逛逛吧~';
            if (hour < 20)  return '傍晚好！南湖的黄昏总是最美的~';
            if (hour < 23)  return '晚上好！是去夜跑还是回宿舍休息呢？';
            return '夜深了，欢迎回到南湖。注意休息哦~';
        }

        // 根据打卡数量判定称号
        function getTitleByCheckInCount(count, presetTitle) {
            // 如果有预设称号（原登录时的称号）优先保留
            // 但如果用户打卡达到新等级，则升级
            if (count >= 5) return '南湖活地图';
            if (count >= 3) return '校园该溜子';
            return '初来乍到';
        }

        // 检查是否夜间（用于主题切换）
        function isNightTime() {
            const hour = new Date().getHours();
            return hour >= 18 || hour < 6;
        }

        // 切换主题
        function applyTheme(isNight) {
            if (isNight) {
                document.documentElement.setAttribute('data-theme', 'night');
            } else {
                document.documentElement.removeAttribute('data-theme');
            }
        }

        /* ======================================================
         * 第四层：功能模块
         * ====================================================== */

        // ========== 全局地图实例 ==========
        let map = null;
        let locationMarkers = [];
        let activeMarker = null;
        let currentFilter = 'all';       // 当前筛选分类
        let currentLayerType = 'standard'; // 当前图层类型

        // ========== 模块1：用户登录系统 ==========

        // 根据学号查找用户（匹配预设，否则默认用户）
        function findUserByStudentId(studentId) {
            const id = (studentId || '').trim();
            if (id && USERS[id]) {
                return { ...USERS[id], id };
            }
            return { ...DEFAULT_USER, id: id || 'guest' };
        }

        // 执行登录
        function handleLogin(studentId) {
            console.log('[🔍DEBUG] === handleLogin START === 学号:', studentId);
            const user = findUserByStudentId(studentId);
            console.log('[🔍DEBUG] findUserByStudentId 结果:', JSON.stringify(user));
            if (!user) {
                console.error('[🔍DEBUG] ❌ 用户为null! 登录失败');
                alert('学号不存在，请检查后重试');
                return;
            }
            AppState.currentUser = user;
            console.log('[🔍DEBUG] AppState.currentUser 已设置, 准备调用 showWelcomeAndEnterApp');

            // 播放欢迎动画并进入主页
            showWelcomeAndEnterApp(user);
        }

        // 欢迎动画 + 打字机效果，然后进入主页
        function showWelcomeAndEnterApp(user) {
            console.log('[🔍DEBUG] === showWelcomeAndEnterApp START ===');

            // 1. 填充欢迎动画内容
            const avatarEl = document.getElementById('welcome-avatar');
            const nicknameEl = document.getElementById('welcome-nickname');
            const titleEl = document.getElementById('welcome-title');
            const typewriterEl = document.getElementById('welcome-typewriter');

            if (!avatarEl || !nicknameEl || !titleEl || !typewriterEl) {
                console.error('[🔍DEBUG] ❌ welcome-overlay 元素缺失!', { avatarEl: !!avatarEl, nicknameEl: !!nicknameEl, titleEl: !!titleEl, typewriterEl: !!typewriterEl });
                // 元素缺失时直接跳过欢迎动画
                showAppContainer(user);
                return;
            }

            avatarEl.textContent = getAvatarChar(user.nickname);
            nicknameEl.textContent = user.nickname;
            titleEl.textContent = '🏆 ' + user.title;

            // 2. 显示欢迎层
            const overlay = document.getElementById('welcome-overlay');
            console.log('[🔍DEBUG] welcome-overlay 元素:', !!overlay, '当前display:', overlay ? overlay.style.display : 'N/A', '当前class:', overlay ? overlay.className : 'N/A');
            overlay.classList.remove('hide');
            overlay.classList.add('show');
            console.log('[🔍DEBUG] ✅ welcome-overlay 已显示 (class:', overlay.className, ')');

            // 3. 打字机效果显示欢迎文字
            const greetingText = getGreetingByTime();
            typewriterEl.textContent = '';
            let charIndex = 0;
            const typeInterval = setInterval(() => {
                if (charIndex < greetingText.length) {
                    typewriterEl.textContent += greetingText.charAt(charIndex);
                    charIndex++;
                } else {
                    clearInterval(typeInterval);
                }
            }, 60);

            // 4. 延迟后隐藏欢迎动画并进入主页
            setTimeout(() => {
                console.log('[🔍DEBUG] ⏰ 2800ms到 → 开始隐藏 welcome-overlay');
                overlay.classList.add('hide');
                console.log('[🔍DEBUG] ✅ overlay 已加 hide class (', overlay.className, ')');
                setTimeout(() => {
                    console.log('[🔍DEBUG] ⏰ +600ms → 完全移除 overlay, 调用 showAppContainer');
                    overlay.classList.remove('show');
                    overlay.style.display = 'none';
                    console.log('[🔍DEBUG] ✅ overlay display=none, 即将进入 showAppContainer');
                    showAppContainer(user);
                }, 600);
            }, 2800);
        }

        // 显示主页应用容器
        function showAppContainer(user) {
            console.log('[🔍DEBUG] ========== showAppContainer START ==========');
            console.log('[🔍DEBUG] user对象:', JSON.stringify(user));

            // 更新导航栏用户信息
            var navNick = document.getElementById('nav-nickname');
            var navTitle = document.getElementById('nav-title');
            var navAvatar = document.getElementById('nav-avatar');
            console.log('[🔍DEBUG] 导航栏元素:', { navNick: !!navNick, navTitle: !!navTitle, navAvatar: !!navAvatar });

            if (navNick) navNick.textContent = user.nickname;
            if (navTitle) navTitle.textContent = user.title;
            if (navAvatar) navAvatar.textContent = getAvatarChar(user.nickname);

            // 同步导航栏称号徽章
            syncNavTitleBadge(user.title);

            // 切换显示应用主容器
            var loginPage = document.getElementById('login-page');
            var appEl = document.getElementById('app');
            console.log('[🔍DEBUG] 切换前 → login-page:', loginPage ? loginPage.style.display : 'N/A', 'app:', appEl ? appEl.style.display : 'N/A');

            if (loginPage) loginPage.style.display = 'none';
            if (appEl) {
                appEl.style.display = 'flex';
                console.log('[🔍DEBUG] ✅ #app 已设为 display:flex');
            } else {
                console.error('[🔍DEBUG] ❌ #app 元素不存在!');
            }

            // 验证切换后状态
            console.log('[🔍DEBUG] 切换后 → #app display:', appEl ? appEl.style.display : 'N/A', '#app offsetWidth:', appEl ? appEl.offsetWidth : 'N/A');

            // 应用主题（日/夜模式）
            AppState.isNightMode = isNightTime();
            applyTheme(AppState.isNightMode);

            // 初始化3D地图
            try { initMap(); } catch(e) { console.error('[WUT Init] initMap 失败:', e); }

            // 绑定地点卡片事件
            try { initLocationCardEvents(); } catch(e) { console.error('[WUT Init] initLocationCardEvents 失败:', e); }

            // 初始化今日南湖卡片（天气+动态+提示）
            try { initTodayNanhu(); } catch(e) { console.error('[WUT Init] initTodayNanhu 失败:', e); }

            // 初始化AI导游对话系统（南湖阿理）
            try { initGuideChat(); } catch(e) { console.error('[WUT Init] initGuideChat 失败:', e); }

            // 初始化夜游模式（时间检测 + 弹框事件绑定）
            try { bindNightModeEvents(); } catch(e) { console.error('[WUT Init] bindNightModeEvents 失败:', e); }
            try { initNightModeCheck(); } catch(e) { console.error('[WUT Init] initNightModeCheck 失败:', e); }

            // 初始化底部Tab导航 + 个人中心事件
            try { initBottomTabs(); } catch(e) { console.error('[WUT Init] initBottomTabs 失败:', e); }
            try { initProfileEvents(); } catch(e) { console.error('[WUT Init] initProfileEvents 失败:', e); }

            console.log('[WUT Init] 所有模块初始化完成');
        }

        // ========== 模块2：高德3D地图 + 标注点 ==========

        // 初始化3D地图
        function initMap() {
            const container = document.getElementById('map-container');
            const loadingEl = document.getElementById('map-loading');

            // 检查高德API是否加载成功
            if (typeof AMap === 'undefined') {
                if (loadingEl) {
                    loadingEl.innerHTML = '<div style="color:#4A90D9;font-size:14px;">🗺️ 地图API未加载<br><small style="opacity:0.6">请检查网络或替换高德Key</small></div>';
                }
                console.warn('[WUT Map] 高德地图API未加载，请确认Key配置正确');
                return;
            }

            try {
                map = new AMap.Map('map-container', {
                    viewMode: '3D',          // 3D视角
                    pitch: 55,               // 倾斜角度
                    zoom: 17,                // 初始缩放（聚焦校园内部）
                    center: CENTER_POS,      // 南湖校区中心点
                    showLabel: true,
                    showBuildingBlock: true, // 3D建筑拉伸
                    skyColor: '#BDD5FF',    // 浅蓝天（标准风格）
                    features: ['bg', 'road', 'building', 'point']
                });

                // 地图加载完成回调
                map.on('complete', function() {
                    console.log('[WUT Map] 3D地图加载完成');
                    if (loadingEl) loadingEl.style.display = 'none';
                    // 创建地点标注
                    createLocationMarkers();
                });

                // 兼容：如果complete事件未触发（某些版本），延迟隐藏loading
                setTimeout(function() {
                    if (loadingEl && loadingEl.style.display !== 'none') {
                        loadingEl.style.display = 'none';
                        createLocationMarkers();
                    }
                }, 3000);

            } catch (err) {
                console.error('[WUT Map] 地图初始化失败:', err);
                if (loadingEl) {
                    loadingEl.innerHTML = '<div style="color:#ff6b6b;font-size:14px;">⚠️ 地图初始化失败<br><small style="opacity:0.6">' + err.message + '</small></div>';
                }
            }
        }

        // 创建自定义Marker覆盖物
        function createLocationMarkers() {
            if (!map) return;

            LOCATIONS.forEach(function(loc) {
                // 构建自定义Marker的HTML内容
                var markerContent =
                    '<div class="custom-marker" data-id="' + loc.id + '">' +
                        '<div class="custom-marker-icon"><span>' + loc.icon + '</span></div>' +
                        '<div class="custom-marker-label">' + loc.name + '</div>' +
                    '</div>';

                var marker = new AMap.Marker({
                    position: loc.position,
                    content: markerContent,
                    offset: new AMap.Pixel(-20, -50),
                    zIndex: 200,
                    bubble: true,           // 允许事件冒泡，避免被3D层拦截
                    raiseOnDrag: false,
                    extData: loc
                });

                // 点击事件：显示地点卡片（使用bubble确保不被3D层遮挡）
                marker.on('click', function(e) {
                    console.log('[WUT Map] Marker clicked:', loc.name);
                    // 阻止地图默认行为（防止3D层吞掉事件）
                    if (e && e.stopPropagation) e.stopPropagation();
                    onMarkerClick(loc, marker);
                });

                marker.setMap(map);
                locationMarkers.push(marker);
            });

            console.log('[WUT Map] 已创建 ' + LOCATIONS.length + ' 个地点标注');
        }

        // Marker点击处理
        function onMarkerClick(location, marker) {
            // 移除之前的选中态
            if (activeMarker) {
                var prevContent = activeMarker.getContent();
                prevContent = prevContent.replace('active ', '');
                activeMarker.setContent(prevContent);
            }
            // 设置新的选中态
            var content = marker.getContent();
            if (content.indexOf('active ') === -1) {
                content = content.replace('class="custom-marker"', 'class="custom-marker active"');
                marker.setContent(content);
            }
            activeMarker = marker;

            // 更新状态
            AppState.selectedLocation = location;

            // 地图平滑移动到该位置
            if (map) {
                map.setZoomAndCenter(17, location.position, false, 500);
            }

            // 显示地点信息卡片
            showLocationCard(location);

            // 联动：阿理自动介绍该地点
            if (typeof sendLocationGuide === 'function') {
                sendLocationGuide(location);
            }

            console.log('[WUT Map] 选中地点:', location.name);
        }

        // 显示地点信息卡片
        function showLocationCard(location) {
            document.getElementById('lc-icon').textContent = location.icon;
            document.getElementById('lc-name').textContent = location.name;
            document.getElementById('lc-badge').textContent = '🏅 ' + location.checkInBadge;
            document.getElementById('lc-desc').textContent = location.description;
            // 同步到介绍Tab面板内的描述区
            var descInner = document.getElementById('lc-desc-inner');
            if (descInner) descInner.textContent = location.description;

            // 渲染该地点的拼单和小纸条
            renderLocationSocial(location);

            // 刷新打卡按钮状态和进度条
            refreshCardCheckInState(location);

            // 重置到介绍Tab
            switchLcTab('intro');

            var card = document.getElementById('location-card');
            card.classList.add('show');
        }

        // 隐藏地点信息卡片
        function hideLocationCard() {
            var card = document.getElementById('location-card');
            card.classList.remove('show');

            // 清除Marker选中态
            if (activeMarker) {
                var content = activeMarker.getContent();
                content = content.replace('active ', '');
                activeMarker.setContent(content);
                activeMarker = null;
            }
            AppState.selectedLocation = null;
        }

        /* ======================================================
         * 地点卡片 - 社交Tab系统（拼单/小纸条）
         * ====================================================== */

        // 当前选中的地点（用于社交数据过滤）
        var currentCardLocation = null;

        // 渲染地点的社交内容（拼单+纸条）
        function renderLocationSocial(location) {
            currentCardLocation = location;
            var locId = location.id;

            // 过滤该地点的拼单
            var orders = GROUP_ORDERS.filter(function(o) { return o.locationId === locId; });
            // 过滤该地点的小纸条
            var notes = NOTES.filter(function(n) { return n.locationId === locId; });

            // 更新Tab计数
            var orderCountEl = document.getElementById('lc-order-count');
            var noteCountEl = document.getElementById('lc-note-count');
            if (orderCountEl) orderCountEl.textContent = orders.length > 0 ? '(' + orders.length + ')' : '';
            if (noteCountEl) noteCountEl.textContent = notes.length > 0 ? '(' + notes.length + ')' : '';

            // 渲染拼单列表
            renderOrderList(orders);

            // 渲染小纸条列表
            renderNoteList(notes);
        }

        // Tab切换
        function switchLcTab(tabName) {
            var tabs = document.querySelectorAll('.lc-tab');
            tabs.forEach(function(t) {
                t.classList.toggle('active', t.getAttribute('data-tab') === tabName);
            });
            var panels = document.querySelectorAll('.lc-tab-panel');
            panels.forEach(function(p) {
                p.classList.toggle('active', p.id === 'lc-panel-' + tabName);
            });
        }

        // 渲染拼单卡片列表
        function renderOrderList(orders) {
            var container = document.getElementById('lc-panel-orders');
            if (!container) return;

            if (!orders || orders.length === 0) {
                container.innerHTML =
                    '<div class="social-empty">' +
                    '<div class="social-empty-icon">🛒</div>' +
                    '<div class="social-empty-text">这里还没有拼单<br>成为第一个发起人吧~</div>' +
                    '</div>' +
                    '<button class="create-order-btn" onclick="alert(\'🛒 发起拼单\\n\\n功能开发中...\')">➕ 发起拼单</button>';
                return;
            }

            var pendingOrders = orders.filter(function(o) { return o.status === 'pending'; });
            var acceptedOrders = orders.filter(function(o) { return o.status === 'accepted'; });

            var html = '';
            if (pendingOrders.length > 0) {
                pendingOrders.forEach(function(order) { html += buildOrderCardHTML(order); });
            }
            if (acceptedOrders.length > 0) {
                html += '<div class="section-divider-title">已接单</div>';
                acceptedOrders.forEach(function(order) { html += buildOrderCardHTML(order, true); });
            }
            html += '<button class="create-order-btn" onclick="alert(\'🛒 发起拼单\\n\\n功能开发中...\')">➕ 发起拼单</button>';

            container.innerHTML = html;
            bindOrderEvents();
        }

        function buildOrderCardHTML(order, isAccepted) {
            var statusClass = isAccepted ? 'order-status-accepted' : 'order-status-pending';
            var statusText = isAccepted ? '✓ 已接单' : '⏰ 待接单';
            var statusIcon = isAccepted ? '' : '⏱️';
            var btnHtml = isAccepted ?
                '<button class="order-accept-btn accepted" disabled>已接单 ✓</button>' :
                '<button class="order-accept-btn" data-order-id="' + order.id + '">🤝 接单</button>';

            return '<div class="order-card" data-order-id="' + order.id + '">' +
                '<div class="order-card-header">' +
                '<span class="order-icon">🧋</span>' +
                '<span class="order-title">' + order.content + '</span>' +
                '</div>' +
                '<div class="order-body">' +
                '<div class="order-meta-row"><span class="order-avatar-mini">' + (order.initiator.avatar || '?') + '</span><span>' + order.initiator.nickname + '</span></div>' +
                '<div class="order-route"><span>📍 ' + order.pickup + '</span><span class="order-route-arrow">→</span><span>📦 ' + order.delivery + '</span></div>' +
                '<div class="order-meta-row"><span class="order-status-tag ' + statusClass + '">' + statusIcon + ' ' + statusText + '</span></div>' +
                '</div>' +
                '<div class="order-action-row">' + btnHtml + '</div></div>';
        }

        function bindOrderEvents() {
            var btns = document.querySelectorAll('.order-accept-btn:not(.accepted)');
            btns.forEach(function(btn) {
                btn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    var orderId = this.getAttribute('data-order-id');
                    if (!orderId) return;
                    var order = GROUP_ORDERS.find(function(o) { return o.id === orderId; });
                    if (order) {
                        order.status = 'accepted';
                        console.log('[WUT Social] 已接单:', order.content);
                        if (currentCardLocation) {
                            var locOrders = GROUP_ORDERS.filter(function(o) { return o.locationId === currentCardLocation.id; });
                            renderOrderList(locOrders);
                        }
                    }
                });
            });
        }

        // 渲染小纸条列表
        function renderNoteList(notes) {
            var container = document.getElementById('lc-panel-notes');
            if (!container) return;

            if (!notes || notes.length === 0) {
                container.innerHTML =
                    '<div class="social-empty"><div class="social-empty-icon">📝</div><div class="social-empty-text">这里还没有小纸条<br>留下你的第一条留言吧~</div></div>' +
                    '<button class="create-order-btn" style="border-color:rgba(171,71,188,0.25)" onclick="alert(\'📝 发布纸条\')">✏️ 写张纸条</button>';
                return;
            }

            var html = '';
            notes.forEach(function(note) { html += buildNoteCardHTML(note); });
            html += '<button class="create-order-btn" style="border-color:rgba(171,71,188,0.25)" onclick="alert(\'📝 发布纸条\')">✏️ 写张纸条</button>';
            container.innerHTML = html;
            bindNoteEvents();
        }

        function buildNoteCardHTML(note) {
            var replyCount = note.replies ? note.replies.length : 0;
            var repliesHtml = '';
            if (note.replies && note.replies.length > 0) {
                repliesHtml = '<div class="note-replies">';
                note.replies.forEach(function(r) {
                    repliesHtml += '<div class="note-reply-item"><span class="reply-author">' + r.author + '</span>' + r.content + '</div>';
                });
                repliesHtml += '</div>';
            }
            var inputHtml = '<div class="note-reply-input-wrap">' +
                '<input type="text" class="note-reply-input" placeholder="回复这条纸条..." maxlength="100" data-note-id="' + note.id + '" />' +
                '<button class="note-reply-send" data-note-id="' + note.id + '">➤</button></div>';

            return '<div class="note-card" data-note-id="' + note.id + '">' +
                '<div class="note-content">' + note.content + '</div>' +
                '<div class="note-meta"><div class="note-author"><span class="note-author-avatar">匿</span><span>' + note.author + '</span></div>' +
                '<div class="note-replies-count">💬 ' + replyCount + '</div></div>' +
                repliesHtml + inputHtml + '</div>';
        }

        function bindNoteEvents() {
            document.querySelectorAll('.note-reply-send').forEach(function(btn) {
                btn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    var nid = this.getAttribute('data-note-id');
                    var inp = document.querySelector('.note-reply-input[data-note-id="' + nid + '"]');
                    if (!inp || !inp.value.trim()) return;
                    var note = NOTES.find(function(n) { return n.id === nid; });
                    if (note) {
                        if (!note.replies) note.replies = [];
                        note.replies.push({ author: (AppState.currentUser && AppState.currentUser.nickname) || '我', content: inp.value.trim() });
                        console.log('[WUT Social] 回复纸条:', inp.value.trim());
                        if (currentCardLocation) {
                            renderNoteList(NOTES.filter(function(n) { return n.locationId === currentCardLocation.id; }));
                            var el = document.getElementById('lc-note-count');
                            if (el) { var c = NOTES.filter(function(n) { return n.locationId === currentCardLocation.id; }).length; el.textContent = c ? '(' + c + ')' : ''; }
                        }
                    }
                });
            });
            document.querySelectorAll('.note-reply-input').forEach(function(inp) {
                inp.addEventListener('keydown', function(e) {
                    if (e.key === 'Enter') {
                        var b = document.querySelector('.note-reply-send[data-note-id="' + this.getAttribute('data-note-id') + '"]');
                        if (b) b.click();
                    }
                });
            });
        }

        /* ======================================================
         * 打卡系统 - 核心逻辑（银杏叶+徽章+进度+称号）
         * ====================================================== */

        // 称号体系定义
        var TITLE_TIERS = [
            { min: 0,   title: '初来乍到',    desc: '刚踏入南湖的新面孔' },
            { min: 3,   title: '校园该溜子',  desc: '南湖的每条路都走过啦' },
            { min: 5,   title: '南湖活地图',  desc: '闭着眼都能找到路' },
            { min: 8,   title: '南湖传说',    desc: '你就是南湖的传奇' }
        ];

        // 总地标数
        var TOTAL_LOCATIONS = LOCATIONS.length;

        // 执行打卡主流程
        function performCheckIn(location) {
            if (!AppState.currentUser) return;
            var locId = location.id;

            // 检查是否已打卡
            var existingCheckIn = AppState.currentUser.checkIns.find(function(c) {
                return c.locationId === locId;
            });

            if (existingCheckIn) {
                showCheckinDuplicate(existingCheckIn.time);
                return;
            }

            // 1. 记录打卡
            var now = new Date();
            AppState.currentUser.checkIns.push({
                locationId: locId,
                locationName: location.name,
                time: formatTime(now),
                badgeText: location.checkInBadge
            });
            console.log('[WUT CheckIn] 打卡成功:', location.name);

            // 2. 银杏叶飘落
            playGinkgoLeaves();

            // 3. 更新按钮
            updateCheckInButton(true);

            // 4. 延迟显示徽章Toast
            setTimeout(function() { showBadgeToast(location); }, 800);

            // 5. 检查称号升级
            var newTitle = checkAndApplyTitleUpgrade(AppState.currentUser.checkIns.length);
            if (newTitle) {
                setTimeout(function() {
                    showTitleUpgradeToast(newTitle);
                    syncNavTitleBadge(newTitle.title);
                }, 2200);
            }

            // 6. 更新进度条
            updateProgressUI();

            // 7. 清理
            setTimeout(cleanupGinkgoOverlay, 2500);
        }

        function playGinkgoLeaves() {
            var overlay = document.getElementById('ginkgo-overlay');
            overlay.innerHTML = '';
            overlay.classList.add('active');
            for (var i = 0; i < 5; i++) {
                (function(idx) {
                    var leaf = document.createElement('div');
                    leaf.className = 'ginkgo-leaf';
                    leaf.style.left = (10 + Math.random() * 80) + '%';
                    leaf.style.top = '-40px';
                    leaf.style.animationDelay = (idx * 0.15) + 's';
                    leaf.style.transform = 'scale(' + (0.85 + Math.random() * 0.35) + ')';
                    overlay.appendChild(leaf);
                })(i);
            }
        }

        function cleanupGinkgoOverlay() {
            var o = document.getElementById('ginkgo-overlay');
            o.classList.remove('active');
            setTimeout(function() { o.innerHTML = ''; }, 300);
        }

        function showBadgeToast(loc) {
            var t = document.getElementById('badge-toast');
            document.getElementById('bt-location').textContent = loc.name;
            document.getElementById('bt-text').textContent = loc.checkInBadge;
            t.classList.remove('hide-out'); void t.offsetWidth;
            t.classList.add('show');
            setTimeout(function() { t.classList.remove('show'); t.classList.add('hide-out'); }, 2000);
        }

        function showTitleUpgradeToast(tier) {
            var t = document.getElementById('title-upgrade-toast');
            document.getElementById('ut-title').textContent = tier.title;
            document.getElementById('ut-desc').textContent = tier.desc;
            t.classList.add('show');
            setTimeout(function() { t.classList.remove('show'); }, 3000);
        }

        function showCheckinDuplicate(time) {
            var t = document.getElementById('checkin-dup-toast');
            t.textContent = '✅ 已来过这里啦 · ' + (time || '').split(' ')[1] || '';
            t.classList.remove('show'); void t.offsetWidth; t.classList.add('show');
            setTimeout(function() { t.classList.remove('show'); }, 2000);
        }

        function checkAndApplyTitleUpgrade(count) {
            var cur = AppState.currentUser.title || '', newTier = null;
            for (var i = TITLE_TIERS.length - 1; i >= 0; i--) {
                if (count >= TITLE_TIERS[i].min) { newTier = TITLE_TIERS[i]; break; }
            }
            if (!newTier || newTier.title === cur) return null;
            AppState.currentUser.title = newTier.title;
            if (USERS[AppState.currentUser.id]) USERS[AppState.currentUser.id].title = newTier.title;
            console.log('[WUT CheckIn] 称号升级:', cur, '→', newTier.title);
            return newTier;
        }

        function updateCheckInButton(isChecked) {
            var btn = document.getElementById('lc-checkin');
            if (!btn) return;
            if (isChecked) {
                btn.classList.add('checked');
                btn.innerHTML = '✅ 已打卡 · ' + formatTime(new Date()).split(' ')[1];
            } else {
                btn.classList.remove('checked');
                btn.innerHTML = '📍 在此打卡';
            }
        }

        function updateProgressUI() {
            if (!AppState.currentUser) return;
            if (!AppState.currentUser.checkIns || !Array.isArray(AppState.currentUser.checkIns)) {
                AppState.currentUser.checkIns = [];
            }
            var c = AppState.currentUser.checkIns.length, tot = TOTAL_LOCATIONS;
            var pct = tot > 0 ? Math.round((c / tot) * 100) : 0;
            var ve = document.getElementById('lc-progress-value'), fe = document.getElementById('lc-progress-fill');
            if (ve) ve.textContent = c + '/' + tot;
            if (fe) fe.style.width = pct + '%';
        }

        function syncNavTitleBadge(titleText) {
            var b = document.getElementById('nav-title-badge');
            var t = document.getElementById('nav-title');
            var txt = titleText || (AppState.currentUser && AppState.currentUser.title) || '初来乍到';
            if (b) b.textContent = '🏅 ' + txt;
            if (t) t.textContent = txt;
        }

        function refreshCardCheckInState(location) {
            if (!location || !AppState.currentUser) return;
            // 防御：确保checkIns存在且为数组
            if (!AppState.currentUser.checkIns || !Array.isArray(AppState.currentUser.checkIns)) {
                AppState.currentUser.checkIns = [];
            }
            var checked = AppState.currentUser.checkIns.some(function(c) { return c.locationId === location.id; });
            updateCheckInButton(checked);
            if (checked) {
                var rec = AppState.currentUser.checkIns.find(function(c) { return c.locationId === location.id; });
                var btn = document.getElementById('lc-checkin');
                if (btn && rec) btn.innerHTML = '✅ 已打卡 · ' + (rec.time || '').split(' ')[1] || '';
            }
            updateProgressUI();
        }

        // 绑定地点卡片事件（含Tab栏事件）
        function initLocationCardEvents() {
            // 关闭按钮
            var lcClose = document.getElementById('lc-close');
            if (lcClose) lcClose.addEventListener('click', hideLocationCard);

            // 打卡按钮 — 完整打卡流程
            var lcCheckin = document.getElementById('lc-checkin');
            if (lcCheckin) {
                lcCheckin.addEventListener('click', function() {
                    var loc = AppState.selectedLocation;
                    if (!loc) return;
                    performCheckIn(loc);
                });
            }

            // 导航按钮（预留）
            var lcNav = document.getElementById('lc-nav');
            if (lcNav) {
                lcNav.addEventListener('click', function() {
                    var loc = AppState.selectedLocation;
                    if (!loc) return;
                    alert('🧭 导航功能\n\n目标：' + loc.name + '\n坐标：' + loc.position[0].toFixed(4) + ', ' + loc.position[1].toFixed(4) + '\n\n（完整导航将在后续步骤实现）');
                });
            }

            // ========== 地图控件事件绑定 ==========
            initMapControls();

            // ========== 社交Tab栏点击绑定 ==========
            var lcTabs = document.querySelectorAll('.lc-tab');
            lcTabs.forEach(function(tab) {
                tab.addEventListener('click', function() {
                    var tabName = this.getAttribute('data-tab');
                    switchLcTab(tabName);
                });
            });
        }

        // 初始化地图控件（筛选栏 + 复位 + 图层切换）
        function initMapControls() {
            // --- 分类筛选 ---
            var filterBtns = document.querySelectorAll('.filter-btn');
            if (filterBtns.length > 0) {
                filterBtns.forEach(function(btn) {
                    btn.addEventListener('click', function() {
                        var category = this.getAttribute('data-category');

                        // 更新按钮激活态
                        filterBtns.forEach(function(b) { b.classList.remove('active'); });
                        this.classList.add('active');

                        // 筛选Marker
                        currentFilter = category;
                        filterMarkersByCategory(category);
                    });
                });
            }

            // --- 复位按钮 ---
            var resetBtn = document.getElementById('btn-reset-map');
            if (resetBtn) {
                resetBtn.addEventListener('click', function() {
                    if (!map) return;
                    map.setZoomAndCenter(17, CENTER_POS, false, 500);
                    map.setPitch(55);
                    hideLocationCard();  // 同时关闭地点卡片
                    console.log('[WUT Map] 复位到校园中心');
                });
            }

            // --- 图层切换：标准 ---
            var btnStandard = document.getElementById('btn-layer-standard');
            if (btnStandard) {
                btnStandard.addEventListener('click', function() {
                    if (currentLayerType === 'standard') return;
                    currentLayerType = 'standard';
                    if (map) map.setMapStyle('amap://styles/standard');
                    btnStandard.classList.add('active');
                    var btnSat = document.getElementById('btn-layer-satellite');
                    if (btnSat) btnSat.classList.remove('active');
                    console.log('[WUT Map] 切换到标准图层');
                });
            }

            // --- 图层切换：卫星 ---
            var btnSatellite = document.getElementById('btn-layer-satellite');
            if (btnSatellite) {
                btnSatellite.addEventListener('click', function() {
                    if (currentLayerType === 'satellite') return;
                    currentLayerType = 'satellite';
                    if (map) map.setMapStyle('amap://styles/satellite');
                    btnSatellite.classList.add('active');
                    var btnStd = document.getElementById('btn-layer-standard');
                    if (btnStd) btnStd.classList.remove('active');
                    console.log('[WUT Map] 切换到卫星图层');
                });
            }

            console.log('[WUT Map] 地图控件事件已绑定');
        }

        // 按分类筛选Marker显示/隐藏
        function filterMarkersByCategory(category) {
            locationMarkers.forEach(function(marker) {
                var locData = marker.getExtData();
                if (category === 'all' || locData.category === category) {
                    marker.show();
                } else {
                    marker.hide();
                }
            });
            console.log('[WUT Map] 筛选分类:', category,
                '- 显示:', locationMarkers.filter(function(m) {
                    return m.getVisible();
                }).length + '/' + locationMarkers.length);
        }

        /* ======================================================
         * 今日南湖 - 天气API + 校园动态 + 智能提示
         * ====================================================== */

        // 高德天气配置
        var AMAP_WEATHER_KEY = AMAP_KEY;  // 复用地图Key
        var WUHAN_ADCODE = '420100';       // 武汉市adcode

        // 天气图标映射表（天气现象 → emoji）
        var WEATHER_ICONS = {
            '晴': '☀️', '晴间多云': '⛅', '多云': '⛅', '少云': '🌤️',
            '阴': '☁️', '阵雨': '🌦️', '雷阵雨': '⛈️', '小雨': '🌧️',
            '中雨': '🌧️', '大雨': '🌧️', '暴雨': '🌧️', '雪': '❄️',
            '雾': '🌫️', '霾': '😷', '浮尘': '🌫️', '沙尘暴': '🌪️'
        };

        // 校园动态模拟池（随机抽取4条）
        var DYNAMICS_POOL = [
            { icon: '📚', text: '图书馆今日座席率: 78%' },
            { icon: '🍗', text: '智苑食堂特推: 黄焖鸡米饭' },
            { icon: '🍱', text: '越苑食堂一楼麦当劳新品上市' },
            { icon: '⚽', text: '北体育场灯光: 18:00-22:00 开启' },
            { icon: '🏟️', text: '体育馆羽毛球场地剩余3片' },
            { icon: '📣', text: '博学广场: 社团招新进行中' },
            { icon: '🎓', text: '管理学院学术讲座: 19:00 博学主楼' },
            { icon: '🚌', text: '校车时刻表: 末班车 21:30' },
            { icon: '📮', text: '快递点通知: 今日最后取件 20:00' },
            { icon: '🌸', text: '智园花坛花开正盛，适合拍照~' },
            { icon: '💻', text: '计算机房开放: 新1教学楼302-305' },
            { icon: '🎵', text: '周末草坪音乐会: 博学广场 19:00' }
        ];

        // 初始化今日南湖卡片
        function initTodayNanhu() {
            // 绑定折叠事件
            document.getElementById('tn-header').addEventListener('click', function() {
                toggleTodayNanhu();
            });

            // 绑定快捷按钮事件（预留）
            document.getElementById('tn-btn-library').addEventListener('click', function() {
                alert('📚 图书馆预约\n\n功能开发中...\n后续将对接图书馆预约系统');
            });
            document.getElementById('tn-btn-canteen').addEventListener('click', function() {
                alert('🍜 食堂查餐\n\n功能开发中...\n后续将展示今日菜单');
            });
            document.getElementById('tn-btn-sports').addEventListener('click', function() {
                alert('⚽ 体育场地\n\n功能开发中...\n后续将显示场地预约状态');
            });

            // 加载天气数据
            fetchWeatherAndRender();
        }

        // 折叠/展开切换
        function toggleTodayNanhu() {
            var card = document.getElementById('today-nanhu');
            card.classList.toggle('collapsed');
            console.log('[WUT TodayNanhu] 折叠状态:', card.classList.contains('collapsed'));
        }

        // 调用高德天气API + 渲染卡片
        function fetchWeatherAndRender() {
            var url = 'https://restapi.amap.com/v3/weather/weatherInfo?' +
                'key=' + AMAP_WEATHER_KEY +
                '&city=' + WUHAN_ADCODE +
                '&extensions=base&output=json';

            fetch(url)
                .then(function(res) { return res.json(); })
                .then(function(data) {
                    console.log('[WUT Weather] API返回:', data);
                    renderWeatherCard(data);
                })
                .catch(function(err) {
                    console.warn('[WUT Weather] API调用失败，使用模拟数据:', err);
                    renderWeatherCard(null);  // 传入null触发模拟数据兜底
                });
        }

        // 渲染天气卡片（真实数据或模拟兜底）
        function renderWeatherCard(data) {
            var weatherInfo;
            var useRealData = data && data.status === '1' && data.lives && data.lives.length > 0;

            if (useRealData) {
                weatherInfo = data.lives[0];
                console.log('[WUT Weather] 使用真实数据:', weatherInfo.weather, weatherInfo.temperature + '°C');
            } else {
                // 模拟数据兜底
                weatherInfo = {
                    weather: '晴',
                    temperature: String(Math.floor(25 + Math.random() * 10)),
                    winddirection: '南风',
                    windpower: '≤3',
                    humidity: Math.floor(40 + Math.random() * 30)
                };
                console.log('[WUT Weather] 使用模拟数据');
            }

            // --- 填充天气区域 ---
            var temp = parseInt(weatherInfo.temperature);
            var feelsLike = temp + (weatherInfo.windpower === '≤3' ? 2 : -1);  // 简化体感温度计算

            var iconStr = WEATHER_ICONS[weatherInfo.weather] || '🌤️';
            document.getElementById('tn-weather-icon').textContent = iconStr;
            document.getElementById('tn-temp').textContent = temp + '°';
            document.getElementById('tn-detail').textContent =
                '体感 ' + feelsLike + '° · ' + weatherInfo.winddirection + ' ' + weatherInfo.windpower + '级 · 湿度 ' + weatherInfo.humidity + '%';

            // 显示天气区，隐藏loading
            document.getElementById('tn-loading').style.display = 'none';
            document.getElementById('tn-weather').style.display = '';
            document.getElementById('tn-divider1').style.display = '';

            // --- 填充校园动态 ---
            renderCampusDynamics(temp);

            // --- 填充智能提示 ---
            renderSmartTip(weatherInfo, temp);

            // --- 显示底部元素 ---
            document.getElementById('tn-divider2').style.display = '';
            document.getElementById('tn-divider3').style.display = '';
            document.getElementById('tn-actions').style.display = '';
        }

        // 渲染校园动态列表（从池中随机抽4条）
        function renderCampusDynamics(temp) {
            // 根据时段调整座席率等动态
            var hour = new Date().getHours();
            var seatRate = hour >= 8 && hour <= 11 ? '65%' :
                           hour >= 14 && hour <= 17 ? '85%' :
                           hour >= 19 && hour <= 22 ? '72%' : '35%';

            // 构建带时间感知的动态数组
            var dynamics = [
                { icon: '📚', text: '图书馆今日座席率: ' + seatRate }
            ];

            // 从池中随机抽取3条（排除已添加的）
            var shuffled = DYNAMICS_POOL.slice().sort(function() { return 0.5 - Math.random(); });
            for (var i = 0; i < shuffled.length && dynamics.length < 4; i++) {
                // 避免重复
                if (shuffled[i].text.indexOf('座席率') === -1) {
                    dynamics.push(shuffled[i]);
                }
            }

            // 渲染HTML
            var html = '';
            for (var j = 0; j < dynamics.length; j++) {
                html += '<div class="tn-dynamic-item">' +
                    '<span class="dyn-icon">' + dynamics[j].icon + '</span>' +
                    '<span>' + dynamics[j].text + '</span></div>';
            }
            document.getElementById('tn-dynamic-list').innerHTML = html;
            document.getElementById('tn-dynamics').style.display = '';
        }

        // 生成天气+时间感知的智能提示文案
        function renderSmartTip(weatherInfo, temp) {
            var hour = new Date().getHours();
            var tip = '';

            // 温度判断优先
            if (temp >= 35) {
                tip = '今天超热！建议在图书馆吹空调，出门记得防晒补水~';
            } else if (temp < 10) {
                tip = '有点冷哦，出门记得加件外套，注意保暖！';
            } else if (weatherInfo.weather.indexOf('雨') !== -1 || weatherInfo.weather.indexOf('阵雨') !== -1) {
                tip = '下雨了，去图书馆自习是个好选择。记得带伞出门~';
            } else if (hour >= 17 && hour <= 20 && weatherInfo.weather.indexOf('雨') === -1) {
                tip = '南湖的黄昏最美，傍晚去博学广场走走吧~';
            } else if (hour >= 11 && hour <= 13) {
                tip = '干饭时间到！智苑食堂走起，今天吃点好的~';
            } else if (hour >= 7 && hour <= 9) {
                tip = '早安！新的一天开始了，图书馆早起的鸟儿有位坐~';
            } else if (hour >= 19 && hour <= 23) {
                tip = '夜深了，北体育场的灯光还亮着，要不要去跑两圈？';
            } else if (temp >= 28 && temp <= 34) {
                tip = '今天比较温暖，适合在博学广场晒太阳或者去操场活动~';
            } else {
                tip = '今天天气不错，祝你在南湖度过愉快的一天！';
            }

            document.getElementById('tn-tip-text').textContent = tip;
            document.getElementById('tn-tip').style.display = '';
        }

        /* ======================================================
         * AI导游「南湖阿理」对话系统
         * ====================================================== */

        // ========== AI模型配置（豆包预留） ==========
        // 注意：AI_CONFIG 已在第1872行统一声明，此处仅引用
        // 如需修改配置，请前往文件顶部 const AI_CONFIG 定义处

        // ========== 聊天状态 ==========
        var ChatState = {
            isOpen: false,
            hasGreeted: false,      // 是否已发送过欢迎语
            isTyping: false,        // 阿理是否正在"打字"
            messages: []            // 消息历史
        };

        // ========== 规则引擎：3层匹配系统 ==========

        // 第1层：精确关键词匹配（优先级最高）
        var EXACT_RULES = [
            { keys: ['你是谁', '你叫什么', '介绍一下自己', '自我介绍'],
              reply: '我是南湖阿理🎓，你的专属校园导游！\n\n我在南湖待了四年，图书馆哪个角落安静、食堂哪道菜最好吃、北体育场几点开灯——问我准没错！\n\n有什么想问的尽管说~' },
            { keys: ['你好', '嗨', 'hi', 'hello', '在吗'],
              reply: function() { return getTimeGreeting() + '! 我是南湖阿理，随时为你服务~ 有什么想了解的？'; } },
            { keys: ['谢谢', '感谢', '多谢', '好的', 'ok'],
              reply: '不客气！有需要随时找我~ 🎓' },
            { keys: ['再见', '拜拜', 'bye'],
              reply: '好的，祝你今天在南湖过得愉快！有问题随时回来找我~ 😊' },
            { keys: ['讲个笑话', '来个笑话', '搞笑', '开心一下'],
              reply: '哈哈好！给你讲一个：\n\n为什么图书馆的空调最聪明？\n\n因为它总是给最需要的人降温——毕竟座席率85%的时候只有学霸才坐得住😂\n\n（好吧这个有点冷...但座席率是真的高！）' }
        ];

        // 第2层：模糊关键词匹配（包含即触发）
        var FUZZY_RULES = [
            {
                keywords: ['图书馆', '自习', '学习', '看书', '复习', '考试', '座位', '占座'],
                replies: [
                    '南湖图书馆是全校最好的自习地了📚！从博学主楼往西北走200米就是。\n\n💡 小贴士：现在座席率挺高的，建议早点去占个靠窗的位置，风景超棒~',
                    '想自习的话推荐这几个地方：\n1️⃣ 图书馆（安静、有空调、插座多）\n2️⃣ 博学主楼空教室（人少、方便讨论）\n3️⃣ 管理学院一楼大厅（环境舒适）\n\n要我帮你导航到图书馆吗？',
                    '图书馆开放时间：7:00-22:00，记得带校园卡哦！\n最近期末周人多的话，新1教学楼302-305计算机房也是个不错的选择~'
                ]
            },
            {
                keywords: ['吃饭', '饿', '食堂', '吃什么', '美食', '好吃', '推荐菜', '干饭'],
                replies: [
                    '说到吃的我可就不困了😋！\n\n🍜 **智苑食堂**：热干面一绝，三楼小炒也不错\n🍱 **越苑食堂**：一楼有麦当劳！新品经常上新\n💡 现在这个点去智苑应该不用排队~',
                    '干饭时间到！根据我的经验：\n• 11:30前 → 智苑食堂人少\n• 12:00左右 → 越苑麦当劳排队\n• 错过饭点 → 便利店泡面也是种选择😂\n\n今天食堂特推好像是黄焖鸡米饭！',
                    '作为资深干饭人，我推荐：\n🥇 智苑二楼麻辣香锅（微辣版绝了）\n🥈 越苑一楼黄焖鸡米饭\n🥉 智苑一楼热干面+蛋酒\n\n要不要我帮你导航过去？'
                ]
            },
            {
                keywords: ['运动', '跑步', '健身', '体育馆', '体育场', '打球', '羽毛球', '篮球', '夜跑'],
                replies: [
                    '运动达人看这里🏃！\n\n🏟️ **南湖体育馆**：室内羽毛球/乒乓球/篮球，评分4.6！营业8:00-21:00\n⚽ **北体育场**：400米塑胶跑道，灯光18:00-22:00\n\n晚上去北体夜跑真的超舒服，还能看到南湖的夜景~',
                    '想运动的话：\n• 白天 → 体育馆室内场（空调+不晒）\n• 傍晚(17点后) → 北体育场跑道（夕阳+灯光）\n• 夜间 → 体育馆或操场都行\n\n记得带水壶和运动鞋！',
                    '运动装备建议：\n🏟️ 体育馆需要穿运动鞋入场\n⚽ 跑道免费开放，带条毛巾擦汗\n💧 夏天运动记得补水\n\n北体育场的灯光氛围感拉满，强烈推荐傍晚去体验！'
                ]
            },
            {
                keywords: ['宿舍', '住哪里', '住宿', '智园', '慧园', '卓园', '寝室', '回宿舍'],
                replies: [
                    '南湖宿舍区主要有三个：\n\n🏠 **智园**：生活配套最全，楼下便利店+快递点\n🏘️ **慧园**：与智园相邻，步行到食堂很近\n🌳 **卓园**：位于校园南侧，环境清幽\n\n你住在哪个园区？我可以帮你规划路线~',
                    '回宿舍的话，从你现在位置出发大概5-10分钟。\n\n智园在西北侧，慧园在西边，卓园在南边。每个园区都有快递点和便利店，生活很方便~'
                ]
            },
            {
                keywords: ['怎么走', '怎么去', '路线', '导航', '在哪', '位置', '方向', '距离'],
                replies: [
                    '你想去哪里呢？告诉我具体地点，我来帮你规划路线~\n\n常用目的地：\n📚 图书馆  🍜 智苑食堂  🏟️ 体育馆\n🏠 宿舍区  🎯 博学广场',
                    '导航功能正在完善中！目前你可以：\n1. 点击地图上的蓝色标记查看位置\n2. 告诉我你想去的具体地点\n3. 我会告诉你大致方向和距离~'
                ]
            },
            {
                keywords: ['天气', '下雨', '晴天', '温度', '冷', '热', '伞', '防晒', '穿衣'],
                replies: function() {
                    var tempEl = document.getElementById('tn-temp');
                    var temp = tempEl ? (tempEl.textContent.replace('°', '') || '--') : '--';
                    var weatherIcon = document.getElementById('tn-weather-icon');
                    var weatherStr = weatherIcon ? weatherIcon.textContent : '';
                    if (temp === '--') {
                        return '天气数据还在加载中~你可以看看左上角的「今日南湖」卡片获取最新天气信息☀️';
                    }
                    return '当前南湖天气：' + weatherStr + ' ' + temp + '°C\n\n' +
                        (parseInt(temp) >= 30 ? '🔥 今天比较热，出门注意防晒补水！' :
                         parseInt(temp) <= 15 ? '❄️ 有点凉，建议加件外套~' :
                         '🌤️ 天气不错，适合出去走走！') +
                        '\n详细天气信息可以看左上角的「今日南湖」卡片哦~';
                }
            },
            {
                keywords: ['博学广场', '地标', '景点', '拍照', '好看', '打卡', '逛逛'],
                replies: [
                    '博学广场是南湖的地标级存在🎯！\n\n连接图书馆和教学楼的中心地带，24小时开放。\n黄昏时分去拍照绝美，很多同学都在那拍毕业照~\n\n现在那边好像还有社团招新的活动！',
                    '南湖值得逛的地方：\n🎯 博学广场 — 地标打卡必去\n🌸 智园花坛 — 春天花开很漂亮\n🏛️ 图书馆前广场 — 建筑很有设计感\n⚽ 体育场看台 — 可以俯瞰整个校园\n\n要我帮你规划一条游览路线吗？'
                ]
            },
            {
                keywords: ['上课', '教室', '教学楼', '课表', '课程', '新1', '博学主楼'],
                replies: [
                    '教学楼主要就两个区域：\n\n🏫 **博学主楼**：核心教学区，气势恢宏，大部分课都在这上\n🔬 **理学院/管理学院**：专业教学楼\n\n找教室小技巧：新1-新4号楼连在一起，迷路就看楼层指示牌~'
                ]
            },
            {
                keywords: ['校车', '交通', '出行', '公交', '地铁', '大门', '西门', '东门', '南门'],
                replies: [
                    '南湖校区交通信息：\n\n🚌 校车末班车 21:30\n🚇 最近地铁站：2号线「杨家湾站」，出站打车约10分钟\n🚪 主要出入口：西1门（近雄楚大道）、东门（近文秀街）\n\n出校门的话建议走西1门，打车方便~'
                ]
            }
        ];

        // 第3层：兜底回复池（随机选取）
        var FALLBACK_REPLIES = [
            '嗯...这个问题有点超出我的知识范围了😅 不过我可以帮你问问别的！\n试试问这些：\n• "附近有什么好吃的？" \n• "哪里适合自习？" \n• "图书馆怎么走？"',
            '哎呀，这个问题把我难住了🤔 不过别担心！\n关于南湖的吃喝玩乐、学习场所、运动场地我都很熟~ 换个问题试试？',
            'Hmm...让我想想... 这个我还真不太确定😂 \n不过我对南湖的一草一木都很熟悉，换个角度问我吧！',
            '这个问题有点深奥啊🙈 我还是更适合当你的校园向导~ \n试试："帮我推荐个地方" 或者 "今天天气怎么样"？'
        ];

        // 时段感知问候语
        function getTimeGreeting() {
            var h = new Date().getHours();
            if (h >= 5 && h < 9) return '早上好呀';
            if (h >= 9 && h < 11) return '上午好';
            if (h >= 11 && h < 14) return '中午好';
            if (h >= 14 && h < 18) return '下午好';
            if (h >= 18 && h < 22) return '晚上好';
            return '夜深了';
        }

        // 生成首次打开的主动问候语
        function getWelcomeMessage() {
            var h = new Date().getHours();
            var greetings = [];
            if (h >= 7 && h < 10) {
                greetings = [
                    getTimeGreeting() + '！刚起吗？我刚从智苑吃完热干面回来，精神满满！\n今天想做什么？我可以帮你规划路线、推荐美食、或者聊聊南湖的趣事~',
                    getTimeGreeting() + '！新的一天开始了~ 图书馆早起的鸟儿有位坐，要不要我帮你查查今天的校园动态？'
                ];
            } else if (h >= 11 && h < 13) {
                greetings = [
                    getTimeGreeting() + '！干饭时间到啦😋 智苑食堂的黄焖鸡米饭是今日特推，要一起去吗？',
                    getTimeGreeting() + '！这个点你是不是饿了？我推荐智苑三楼的小炒，绝对不踩雷~'
                ];
            } else if (h >= 14 && h < 17) {
                greetings = [
                    getTimeGreeting() + '！下午容易犯困，要不要去图书馆充充电？\n或者去博学广场走走透透气~',
                    getTimeGreeting() + '！阳光正好，适合在校园里散散步。有什么想了解的吗？'
                ];
            } else if (h >= 17 && h < 20) {
                greetings = [
                    getTimeGreeting() + '！南湖的黄昏最美，傍晚去博学广场走走吧~ 夕阳洒在教学楼上超好看！',
                    getTimeGreeting() + '！一天辛苦了！要不要去北体育场跑两圈放松一下？'
                ];
            } else if (h >= 20 || h < 2) {
                greetings = [
                    getTimeGreeting() + '！夜深了还在逛南湖吗？北体育场的灯光还亮着，要不要去看看？',
                    getTimeGreeting() + '！这么晚了还不休息呀~ 不过有我陪你聊天也挺好的😄'
                ];
            } else {
                greetings = [
                    getTimeGreeting() + '！欢迎来到南湖！我是你的专属导游阿理🎓\n有什么问题都可以问我~',
                    getTimeGreeting() + '！很高兴见到你！在南湖有任何需要帮助的，随时叫我~'
                ];
            }
            return greetings[Math.floor(Math.random() * greetings.length)];
        }

        // Marker点击时的联动对话
        function getLocationGuideText(location) {
            // 夜间模式：使用夜间专属文案
            if (NightMode && NightMode.active) {
                return getNightLocationText(location.id);
            }

            var texts = {
                'library': '哟，要去图书馆啊📚！好习惯！\n图书馆在博学主楼西北侧约200米，从你现在的方向往西北走3分钟就到了。\n\n💡 座席率挺高的，建议早点去占个好位置~',
                'canteen_zhi': '智苑食堂！干饭人的圣地🍜！\n三层楼各有特色：一楼热干面、二楼小炒、三楼特色窗口。\n\n今天特推好像是黄焖鸡米饭，冲！',
                'canteen_yue': '越苑食堂！这边一楼有麦当劳🍔！\n新品经常上新，不想排长队的话11:30之前去~',
                'teaching': '博学主楼！南湖的核心教学楼🏫！\n大部分课程都在这里上，建筑很有气势。\n期末周这座楼可是"一座难求"的存在...',
                'management': '管理学院大楼🏛️！商学院同学的大本营。\n学术氛围浓厚，经常举办讲座和活动。',
                'science': '理学院！物理科学与技术系所在地🔬！\n基础实验大楼就在旁边，理工科的核心阵地~',
                'gym': '南湖体育馆🏟️！评分高达4.6！\n羽毛球、乒乓球、篮球都有，营业时间8:00-21:00。\n现在去说不定还能抢到场！',
                'stadium_north': '北体育场⚽！标准400米塑胶跑道！\n灯光18:00-22:00开启，夜跑氛围感拉满！\n要不要现在就去跑两圈？',
                'stadium_south': '南区运动场🏃！综合运动场所。\n傍晚来这里看夕阳，绝美体验！',
                'dorm_zhi': '智园宿舍区🏠！南湖学子的家！\n楼下便利店、水果店、快递点一应俱全，生活超方便~',
                'dorm_hui': '慧园宿舍区🏘️！与智园相邻！\n步行到食堂和操场都很近，位置很不错~',
                'dorm_zhuo': '卓园🌳！位于校园南侧！\n环境清幽，是很多同学向往的居住地~',
                'plaza': '博学广场🎯！南湖的标志性地点！\n连接图书馆和教学楼的中枢地带，24小时开放。\n现在那边好像还有活动在进行中...'
            };
            return texts[location.id] || '这是个好地方！' + (location.description || '有什么想了解的可以问我~');
        }

        // ========== 核心函数 ==========

        // 统一AI响应入口（未来切换只需改provider）
        function getAIResponse(userMessage, context) {
            if (AI_CONFIG.provider === 'doubao') {
                return callDoubaoAPI(userMessage, context);  // 豆包预留
            } else {
                return matchRuleResponse(userMessage, context);  // 当前使用规则引擎
            }
        }

        // 豆包API调用（预留空函数）
        function callDoubaoAPI(userMessage, context) {
            console.log('[WUT Guide] 豆包API预留 - 尚未配置');
            // TODO: 接入豆包大模型
            // 示例结构：
            // fetch(AI_CONFIG.doubao.endpoint, {
            //     method: 'POST',
            //     headers: { 'Authorization': 'Bearer ' + AI_CONFIG.doubao.apiKey },
            //     body: JSON.stringify({
            //         model: AI_CONFIG.doubao.model,
            //         messages: [{ role: 'user', content: userMessage }]
            //     })
            // }).then(res => res.json()).then(data => data.choices[0].message.content);
            return Promise.resolve('豆包大模型接入开发中...敬请期待！');
        }

        // 规则引擎：3层匹配（夜间模式优先使用夜间文案）

        // ========== 夜间模式专属回复 ==========
        var NIGHT_RULES = [
            {
                keywords: ['图书馆', '自习', '学习', '看书', '复习', '考试', '座位'],
                replies: [
                    '🌙 夜晚的图书馆别有一番氛围~\n\n📚 灯光很柔和，人也不多，特别适合安静思考。\n不过要注意哦，图书馆22:00就闭馆了，还有时间的话赶紧去！\n\n要不要我帮你导航过去？',
                    '晚上去图书馆的人都是真爱学习🌟\n\n推荐你去三楼靠窗的位置，夜色中的南湖从窗户看出去超美~\n记得带校园卡，别跑空了！'
                ]
            },
            {
                keywords: ['吃饭', '饿', '食堂', '吃什么', '美食', '干饭'],
                replies: [
                    '🌙 这个点还饿呀？深夜干饭人！\n\n智苑食堂可能已经关门了...但别慌！\n• 校园便利店还有泡面/面包\n• 越苑附近有几家外卖还在营业\n• 或者点个宵夜外卖送到校门口？\n\n要帮你查一下吗？',
                    '深夜觅食指南来了😋\n\n食堂基本都关门了，但你可以：\n1️⃣ 便利店（泡面+火腿肠=经典组合）\n2️⃣ 外卖（校门口取餐）\n3️⃣ 宿舍囤货（如果有零食的话）\n\n早知道白天多吃点了哈哈'
                ]
            },
            {
                keywords: ['运动', '跑步', '健身', '体育馆', '体育场', '打球', '夜跑'],
                replies: [
                    '🌃 夜间运动达人！北体育场的灯光已经亮了！\n\n⚽ 跑道灯光18:00-22:00，现在去刚好！\n🏟️ 体育馆室内场也还开着\n\n夜跑的时候抬头能看到星星✨ 南湖的夜空真的很干净~',
                    '晚上运动超有感觉的！🌙\n\n推荐路线：博学广场 → 图书馆 → 北体育场绕圈\n全程大概2公里，夜景绝美！\n记得带好手机照明，注意安全哦~'
                ]
            },
            {
                keywords: ['宿舍', '住哪里', '回宿舍', '寝室'],
                replies: [
                    '🏠 这么晚了要回宿舍啦？\n\n路上注意安全，路灯都亮着的。\n智园/慧园那边路灯比较密集，卓园稍微暗一点建议结伴走~\n\n早点休息，明天又是元气满满的一天！💤',
                    '回宿舍的路上慢点走~ 🌙\n\n南湖的夜晚很安静，只有虫鸣和远处操场的脚步声。\n回到宿舍记得喝杯热水暖暖身子哦！'
                ]
            },
            {
                keywords: ['你好', '嗨', '在吗', 'hello', 'hi'],
                replies: [
                    '🌙 嗨！这么晚还没睡呀？\n我是阿理，陪你夜游南湖~\n夜晚的南湖和白天完全不一样，路灯下的银杏道特别浪漫💫',
                    '晚上好呀！🌟\n夜游南湖是个不错的选择——安静、凉爽、星星也多。\n有什么想聊的随时说，我一直在~'
                ]
            }
        ];

        // 夜间兜底回复
        var NIGHT_FALLBACKS = [
            '🌙 夜晚的南湖很安静呢...\n有什么想问的吗？我陪你慢慢聊~',
            '这么晚了还在逛南湖呀？真是有情调的人✨\n有什么想了解的尽管问我~',
            '夜深了，南湖的灯火渐渐稀疏...\n不过我在这里，随时为你服务🎓'
        ];

        /**
         * 夜间模式规则匹配
         */
        function matchNightRuleResponse(msg) {
            // 第1层：夜间模糊匹配
            for (var k = 0; k < NIGHT_RULES.length; k++) {
                var rule = NIGHT_RULES[k];
                for (var m = 0; m < rule.keywords.length; m++) {
                    if (msg.indexOf(rule.keywords[m]) !== -1) {
                        var replies = rule.replies;
                        return replies[Math.floor(Math.random() * replies.length)];
                    }
                }
            }
            // 兜底
            return NIGHT_FALLBACKS[Math.floor(Math.random() * NIGHT_FALLBACKS.length)];
        }

        /**
         * 夜间地点介绍文案
         */
        function getNightLocationText(locationId) {
            var nightTexts = {
                'library': '🌙 夜晚的图书馆灯光温暖又安静~\n22:00前闭馆，现在去还能待一会儿。\n三楼靠窗位置看夜色中的南湖，超治愈...',
                'canteen_zhi': '🌙 智苑食堂这个点应该关门了...\n不过楼下便利店应该还开着，泡面也是种选择😂',
                'canteen_yue': '🌙 越苑麦当劳也可能打烊了...\n深夜干饭人建议点外卖送到校门口~',
                'teaching': '🌙 博学主楼的灯还亮着几盏...\n那是考研的同学在奋斗吧。向他们致敬🙏',
                'gym': '🌙 体育馆21:00关门...\n如果还想运动，北体育场的跑道还开着！',
                'stadium_north': '⭐ 北体育场的灯光正好亮着！\n夜跑的最佳时机~ 抬头还能看到星星✨',
                'dorm_zhi': '🏠 智园的路灯很亮，回去注意安全~\n早点休息吧，明天见！💤',
                'dorm_hui': '🏠 慧园离这儿不远，慢走~\n晚安！🌙',
                'zhuoyuan': '🌳 卓园这边的路有点暗...\n注意脚下，安全第一哦~',
                'guangchang': '🌙 博学广场的夜晚很安静...\n偶尔能听到远处操场传来的跑步声。',
                'management': '🏛️ 管理学院大楼的灯几乎全灭了...\n只有保安室还亮着一盏灯。',
                'science': '🔬 理学院实验室那边好像还有灯...\n可能有同学在做实验到很晚呢。'
            };
            return nightTexts[locationId] || null;
        }

        function matchRuleResponse(userMessage, context) {
            var msg = userMessage.toLowerCase().trim();
            var isNight = typeof NightMode !== 'undefined' && NightMode.active;

            // 夜间模式：优先使用夜间专属回复
            if (isNight) {
                var nightReply = matchNightRuleResponse(msg);
                if (nightReply) return nightReply;
            }

            // 第1层：精确匹配
            for (var i = 0; i < EXACT_RULES.length; i++) {
                var rule = EXACT_RULES[i];
                for (var j = 0; j < rule.keys.length; j++) {
                    if (msg === rule.keys[j] || msg.indexOf(rule.keys[j]) !== -1) {
                        return typeof rule.reply === 'function' ? rule.reply() : rule.reply;
                    }
                }
            }

            // 第2层：模糊匹配
            for (var k = 0; k < FUZZY_RULES.length; k++) {
                var fuzzyRule = FUZZY_RULES[k];
                for (var m = 0; m < fuzzyRule.keywords.length; m++) {
                    if (msg.indexOf(fuzzyRule.keywords[m]) !== -1) {
                        var replies = fuzzyRule.replies;
                        var picked = replies[Math.floor(Math.random() * replies.length)];
                        return typeof picked === 'function' ? picked() : picked;
                    }
                }
            }

            // 第3层：兜底回复
            return FALLBACK_REPLIES[Math.floor(Math.random() * FALLBACK_REPLIES.length)];
        }

        // ========== UI渲染函数 ==========

        // 渲染单条消息
        function renderChatMessage(type, text) {
            var msgDiv = document.createElement('div');
            msgDiv.className = 'chat-msg ' + type + '-msg';

            var avatarChar = type === 'guide' ? '🎓' : (AppState.currentUser ? getAvatarChar(AppState.currentUser.nickname) : '我');
            var avatarHtml = '<div class="chat-msg-avatar">' + avatarChar + '</div>';
            var bubbleHtml = '<div class="chat-bubble">' + formatMessageText(text) + '</div>';

            if (type === 'guide') {
                msgDiv.innerHTML = avatarHtml + bubbleHtml;
            } else {
                msgDiv.innerHTML = avatarHtml + bubbleHtml;
            }

            document.getElementById('chat-messages').appendChild(msgDiv);
            scrollToBottom();

            return msgDiv;
        }

        // 格式化消息文本（支持换行）
        function formatMessageText(text) {
            return text.replace(/\n/g, '<br>');
        }

        // 打字机效果：逐字显示阿理的回复
        function typeWriterEffect(text, callback) {
            ChatState.isTyping = true;
            updateStatusText('正在输入...');

            var msgDiv = document.createElement('div');
            msgDiv.className = 'chat-msg guide-msg';
            msgDiv.innerHTML = '<div class="chat-msg-avatar">🎓</div><div class="chat-bubble typing-cursor"></div>';
            document.getElementById('chat-messages').appendChild(msgDiv);

            var bubble = msgDiv.querySelector('.chat-bubble');
            var chars = text.split('');
            var index = 0;

            // 打字速度：中文约40ms/字，标点80ms
            function typeNext() {
                if (index < chars.length) {
                    var char = chars[index++];
                    // 处理换行
                    if (char === '\n') {
                        bubble.innerHTML += '<br>';
                    } else {
                        bubble.innerHTML += char;
                    }
                    scrollToBottom();

                    // 动态调整速度
                    var delay = /[\u4e00-\u9fa5]/.test(char) ? 35 : 20;
                    setTimeout(typeNext, delay);
                } else {
                    // 打字完成
                    bubble.classList.remove('typing-cursor');
                    ChatState.isTyping = false;
                    updateStatusText('在线 · 随时为你服务');
                    enableInput(true);
                    if (callback) callback();
                }
            }

            // 开始打字
            setTimeout(typeNext, 150);  // 初始延迟150ms，快速响应
        }

        // 滚动到底部
        function scrollToBottom() {
            var container = document.getElementById('chat-messages');
            container.scrollTop = container.scrollHeight;
        }

        // 更新状态文字
        function updateStatusText(text) {
            var el = document.getElementById('chat-status-text');
            if (el) el.textContent = text;
        }

        // 启用/禁用输入框
        function enableInput(enabled) {
            var input = document.getElementById('chat-input');
            var sendBtn = document.getElementById('chat-send');
            input.disabled = !enabled;
            sendBtn.disabled = !enabled;
            if (enabled) input.focus();
        }

        // 发送用户消息并获取回复
        function sendMessage(text) {
            if (!text.trim()) return;

            // 显示用户消息
            renderChatMessage('user', text);
            ChatState.messages.push({ type: 'user', text: text });

            // 清空输入框
            document.getElementById('chat-input').value = '';

            // 禁用输入（等待回复）
            enableInput(false);

            // 获取AI回复
            var response = getAIResponse(text, null);

            if (typeof response === 'string') {
                // 同步返回（规则引擎）：直接打字机显示
                typeWriterEffect(response);
                ChatState.messages.push({ type: 'guide', text: response });
            } else if (response && response.then) {
                // 异步返回（豆包API）
                response.then(function(replyText) {
                    typeWriterEffect(replyText);
                    ChatState.messages.push({ type: 'guide', text: replyText });
                });
            }
        }

        // 发送Marker联动对话
        function sendLocationGuide(location) {
            openChatPanel();
            var guideText = getLocationGuideText(location);
            renderChatMessage('guide', guideText);
            ChatState.messages.push({ type: 'guide', text: guideText });
        }

        // ========== 聊天面板控制 ==========

        // 打开聊天面板
        function openChatPanel() {
            var panel = document.getElementById('chat-panel');
            var fab = document.getElementById('guide-fab');
            panel.classList.add('show');
            fab.style.opacity = '0';
            fab.style.pointerEvents = 'none';
            ChatState.isOpen = true;

            // 首次打开时发送欢迎语
            if (!ChatState.hasGreeted) {
                ChatState.hasGreeted = true;
                setTimeout(function() {
                    var welcomeMsg = getWelcomeMessage();
                    typeWriterEffect(welcomeMsg);
                    ChatState.messages.push({ type: 'guide', text: welcomeMsg });
                    // 显示快捷气泡
                    document.getElementById('chat-quick-actions').style.display = '';
                }, 400);
            } else {
                document.getElementById('chat-quick-actions').style.display = '';
            }

            setTimeout(function() {
                document.getElementById('chat-input').focus();
            }, 400);
        }

        // 关闭聊天面板
        function closeChatPanel() {
            var panel = document.getElementById('chat-panel');
            var fab = document.getElementById('guide-fab');
            panel.classList.remove('show');
            fab.style.opacity = '1';
            fab.style.pointerEvents = 'auto';
            ChatState.isOpen = false;
            document.getElementById('chat-quick-actions').style.display = 'none';
        }

        // 最小化（等同于关闭）
        function minimizeChatPanel() {
            closeChatPanel();
        }

        // 初始化AI导游聊天系统的事件绑定
        function initGuideChat() {
            // 悬浮按钮：打开聊天面板
            document.getElementById('guide-fab').addEventListener('click', function(e) {
                e.stopPropagation();
                openChatPanel();
            });

            // 关闭按钮
            document.getElementById('chat-close').addEventListener('click', function(e) {
                e.stopPropagation();
                closeChatPanel();
            });

            // 最小化按钮
            document.getElementById('chat-minimize').addEventListener('click', function(e) {
                e.stopPropagation();
                minimizeChatPanel();
            });

            // 发送按钮
            document.getElementById('chat-send').addEventListener('click', function() {
                var input = document.getElementById('chat-input');
                if (input.value.trim()) {
                    sendMessage(input.value);
                }
            });

            // 输入框回车发送
            document.getElementById('chat-input').addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && !e.shiftKey && this.value.trim()) {
                    e.preventDefault();
                    sendMessage(this.value);
                }
            });

            // 快捷提问气泡点击
            var quickChips = document.querySelectorAll('.quick-action-chip');
            quickChips.forEach(function(chip) {
                chip.addEventListener('click', function() {
                    var q = this.getAttribute('data-q');
                    if (q) sendMessage(q);
                });
            });

            console.log('[WUT Guide] 南湖阿理对话系统已初始化');
        }

        /* ======================================================
         * 第五层：事件绑定与初始化入口
         * ====================================================== */

        function initEventListeners() {
            console.log('[🔍DEBUG] ========== initEventListeners START ==========');

            // 学号输入框：回车快捷登录
            const input = document.getElementById('student-id-input');
            var submitBtn = document.getElementById('login-submit-btn');
            console.log('[🔍DEBUG] 登录元素检查 → input:', !!input, 'submitBtn:', !!submitBtn, 'input value:', input ? input.value : 'N/A');

            if (!input || !submitBtn) {
                console.error('[🔍DEBUG] ❌ 登录元素缺失! input:', !!input, 'btn:', !!submitBtn);
                return;
            }

            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    console.log('[🔍DEBUG] ⌨️ 回车触发登录, 学号:', input.value);
                    handleLogin(input.value);
                }
            });

            // 登录按钮点击
            submitBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('[🔍DEBUG] 🖱️ 按钮点击触发登录, 学号:', input.value);
                handleLogin(input.value);
            });
            console.log('[🔍DEBUG] ✅ 登录事件已绑定(回车+按钮点击)');

            // 预设学号快捷填充
            document.querySelectorAll('.preset-id').forEach(el => {
                el.addEventListener('click', () => {
                    const presetId = el.getAttribute('data-id');
                    input.value = presetId;
                    console.log('[WUT Login] 预设学号点击:', presetId);
                    handleLogin(presetId);
                });
            });

            // 防止form默认提交（双重保险）
            var loginForm = document.getElementById('login-form');
            if (loginForm) {
                loginForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log('[WUT Login] form submit 被拦截, 学号:', input.value);
                    handleLogin(input.value);
                    return false;
                });
            }

            console.log('[WUT Login] 登录事件监听已绑定');
        }

        // 页面加载完成后的初始化
        function onAppInit() {
            initEventListeners();
        }

        /* ======================================================
         * 第7步：夜游模式系统
         * 20:00-06:00 弹框邀请 → 用户选择进入/跳过
         * ====================================================== */

        // 夜游状态
        var NightMode = {
            active: false,          // 是否已激活夜游模式
            invited: false,         // 今日是否已弹出过邀请
            starsGenerated: false   // 星星是否已生成
        };

        // 夜游时间配置
        var NIGHT_START_HOUR = 20;  // 20:00 开始夜游时段
        var NIGHT_END_HOUR = 6;     // 06:00 结束夜游时段

        /**
         * 检测当前是否在夜游时段（20:00 - 次日06:00）
         */
        function isNightTime() {
            var h = new Date().getHours();
            return h >= NIGHT_START_HOUR || h < NIGHT_END_HOUR;
        }

        /**
         * 获取"今天"的日期标识（用于localStorage判断）
         */
        function getTodayKey() {
            var d = new Date();
            return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
        }

        /**
         * 检查用户是否选择了"今天不再提示"
         */
        function isNightRemindDisabled() {
            try {
                return localStorage.getItem('wut_night_no_remind_' + getTodayKey()) === 'true';
            } catch (e) { return false; }
        }

        /**
         * 记录"今天不再提示"
         */
        function setNightNoRemind(val) {
            try {
                localStorage.setItem('wut_night_no_remind_' + getTodayKey(), String(!!val));
            } catch (e) {}
        }

        /**
         * 生成星星粒子（CSS伪元素方式：JS创建DOM节点）
         */
        function generateStars() {
            if (NightMode.starsGenerated) return;
            var layer = document.getElementById('stars-layer');
            if (!layer) return;

            // 清空旧星
            layer.innerHTML = '';

            // 生成 ~60 颗普通星星
            for (var i = 0; i < 60; i++) {
                var star = document.createElement('div');
                star.className = 'star' + (Math.random() > 0.85 ? ' big' : '');
                star.style.left = Math.random() * 100 + '%';
                star.style.top = Math.random() * 70 + '%';
                star.style.setProperty('--star-dur', (2 + Math.random() * 4) + 's');
                star.style.setProperty('--star-delay', (Math.random() * 5) + 's');
                star.style.setProperty('--star-opacity', (0.4 + Math.random() * 0.5).toFixed(2));
                layer.appendChild(star);
            }

            // 生成 3 颗流星
            for (var j = 0; j < 3; j++) {
                var ss = document.createElement('div');
                ss.className = 'shooting-star';
                ss.style.right = (10 + Math.random() * 60) + '%';
                ss.style.top = (5 + Math.random() * 25) + '%';
                ss.style.setProperty('--shooting-delay', (6 + j * 5 + Math.random() * 4) + 's');
                layer.appendChild(ss);
            }

            NightMode.starsGenerated = true;
            console.log('[WUT Night] 星星粒子已生成 (60颗星 + 3颗流星)');
        }

        /**
         * 显示夜游邀请弹框
         */
        function showNightInvite() {
            var overlay = document.getElementById('night-invite-overlay');
            if (!overlay) return;
            overlay.classList.add('active');
            NightMode.invited = true;
            console.log('[WUT Night] 夜游邀请弹框已显示');
        }

        /**
         * 关闭邀请弹框
         */
        function hideNightInvite() {
            var overlay = document.getElementById('night-invite-overlay');
            if (!overlay) return;
            overlay.classList.remove('active');
        }

        /**
         * 进入夜游模式：切换主题 + 激活星星 + 更新阿理问候
         */
        function enterNightMode() {
            document.documentElement.setAttribute('data-theme', 'night');
            NightMode.active = true;

            // 激活星星层
            generateStars();
            var layer = document.getElementById('stars-layer');
            if (layer) layer.classList.add('active');

            // 关闭弹框
            hideNightInvite();

            // 如果阿理聊天窗口开着，发一条夜间欢迎消息
            if (AppState.chatOpen && typeof appendGuideMessage === 'function') {
                appendGuideMessage({
                    text: '🌙 哇，你开启了夜游模式！南湖的夜晚很安静，路灯下的银杏道特别美~ 有什么想问的随时叫我哦',
                    isGuide: true,
                    time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
                });
            }

            console.log('[WUT Night] 🌙 夜游模式已开启');
        }

        /**
         * 跳过夜游（保持日间模式）
         */
        function skipNightMode() {
            hideNightInvite();
            console.log('[WUT Night] 用户跳过夜游模式');
        }

        /**
         * 初始化夜游模式检测（在 showAppContainer 中调用）
         */
        function initNightModeCheck() {
            console.log('[WUT Night] 时间检测:', new Date().toLocaleTimeString(), '→ 夜间?', isNightTime());

            if (isNightTime()) {
                // 检查是否已标记为不再提醒
                if (isNightRemindDisabled()) {
                    console.log('[WUT Night] 用户已选择今日不再提示，跳过邀请');
                    return;
                }
                // 延迟1.5秒后显示邀请弹框（等地图加载完）
                setTimeout(function () {
                    if (!NightMode.invited) {
                        showNightInvite();
                    }
                }, 1500);
            } else {
                // 日间确保是正常主题
                document.documentElement.removeAttribute('data-theme');
                NightMode.active = false;
            }
        }

        /**
         * 绑定夜游弹框按钮事件
         */
        function bindNightModeEvents() {
            var btnEnter = document.getElementById('ni-btn-enter');
            var btnSkip = document.getElementById('ni-btn-skip');
            var cbNoRemind = document.getElementById('ni-no-remind');

            if (btnEnter) {
                btnEnter.addEventListener('click', function () {
                    enterNightMode();
                });
            }
            if (btnSkip) {
                btnSkip.addEventListener('click', function () {
                    // 如果勾选了"不再提示"，记录到 localStorage
                    if (cbNoRemind && cbNoRemind.checked) {
                        setNightNoRemind(true);
                    }
                    skipNightMode();
                });
            }
            // 点击遮罩层也关闭
            var overlay = document.getElementById('night-invite-overlay');
            if (overlay) {
                overlay.addEventListener('click', function (e) {
                    if (e.target === overlay) {
                        skipNightMode();
                    }
                });
            }

            console.log('[WUT Night] 弹框事件已绑定');
        }

        /* ======================================================
         * 第8步：三Tab导航 + 足迹图 + 个人中心
         * ====================================================== */

        // ========== Tab切换系统 ==========
        var currentTab = 'explore';

        function switchTab(tabId) {
            if (tabId === currentTab) return;
            currentTab = tabId;

            // 切换面板显示
            document.querySelectorAll('.panel').forEach(function(p) {
                p.classList.remove('active');
            });
            var targetPanel = document.getElementById('panel-' + tabId);
            if (targetPanel) targetPanel.classList.add('active');

            // 切换Tab栏高亮
            document.querySelectorAll('.tab-item').forEach(function(t) {
                t.classList.remove('active');
            });
            var targetTab = document.querySelector('.tab-item[data-tab="' + tabId + '"]');
            if (targetTab) targetTab.classList.add('active');

            // 面板切换时刷新数据
            if (tabId === 'footprint') {
                refreshFootprintData();
            } else if (tabId === 'profile') {
                refreshProfileData();
            }
        }

        function initBottomTabs() {
            document.querySelectorAll('.tab-item').forEach(function(item) {
                item.addEventListener('click', function() {
                    switchTab(this.getAttribute('data-tab'));
                });
            });

            console.log('[WUT Tabs] 底部导航已初始化');
        }

        // ========== 足迹面板 ==========

        // 地标SVG坐标（归一化0-100，基于简化南湖校区轮廓）
        var FP_LOCATIONS = {
            'library':     { x: 35, y: 28, icon: '📚', name: '图书馆' },
            'teaching':    { x: 50, y: 35, icon: '🏫', name: '博学主楼' },
            'management':  { x: 65, y: 32, icon: '🏛️', name: '管院大楼' },
            'science':     { x: 42, y: 48, icon: '🔬', name: '理学院' },
            'gym':         { x: 75, y: 52, icon: '🏟️', name: '体育馆' },
            'canteen_zhi': { x: 25, y: 55, icon: '🍜', name: '智苑食堂' },
            'canteen_yue': { x: 55, y: 60, icon: '🍔', name: '越苑食堂' },
            'stadium_north':{ x: 78, y: 40, icon: '⚽', name: '北体育场' },
            'stadium_south':{ x: 70, y: 72, icon: '🏃', name: '南区运动场' },
            'dorm_zhi':    { x: 18, y: 38, icon: '🏠', name: '智园宿舍' },
            'dorm_hui':    { x: 30, y: 72, icon: '🏘️', name: '慧园宿舍' },
            'dorm_zhuo':   { x: 85, y: 65, icon: '🌳', name: '卓园' },
            'plaza':       { x: 45, y: 22, icon: '🎯', name: '博学广场' }
        };

        // 徽章定义
        var FP_BADGES = [
            { id: 'first',    icon: '🌟', name: '初次探索', desc: '完成第一次打卡',      condition: function(n) { return n >= 1; } },
            { id: 'third',    icon: '🎯', name: '三分天下', desc: '打卡3个地标',          condition: function(n) { return n >= 3; } },
            { id: 'half',     icon: '💎', name: '半壁江山', desc: '打卡7个地标',          condition: function(n) { return n >= 7; } },
            { id: 'explorer', icon: '🗺️', name: '南湖活地图', desc: '打卡全部13个地标',   condition: function(n) { return n >= 13; } },
            { id: 'night',    icon: '🌙', name: '夜行者', desc: '夜间模式打卡',           condition: function(n) { return false; } }  // 特殊徽章预留
        ];

        function refreshFootprintData() {
            console.log('[WUT Footprint] refreshFootprintData 开始执行');
            if (!AppState.currentUser) {
                console.warn('[WUT Footprint] AppState.currentUser 不存在，跳过');
                return;
            }
            var checkIns = AppState.currentUser.checkIns || [];
            var checkedCount = checkIns.length;
            var totalCount = Object.keys(FP_LOCATIONS).length;
            var percent = totalCount > 0 ? Math.round(checkedCount / totalCount * 100) : 0;

            console.log('[WUT Footprint] 打卡数:', checkedCount, '总数:', totalCount, '完成度:', percent + '%');

            // 更新统计数字
            setElText('fp-checked-count', checkedCount);
            setElText('fp-total-count', totalCount);
            setElText('fp-percent', percent + '%');

            // 更新副标题
            var subtitleEl = document.getElementById('fp-subtitle');
            if (subtitleEl) {
                if (checkedCount === 0) {
                    subtitleEl.textContent = '点击地标开始你的探索之旅吧！';
                } else if (checkedCount < totalCount) {
                    subtitleEl.textContent = '还有 ' + (totalCount - checkedCount) + ' 个地方等你发现~';
                } else {
                    subtitleEl.textContent = '太厉害了！你已经探索完整个南湖！';
                }
            }

            // 渲染SVG足迹图
            renderFootprintSVG(checkIns);

            // 渲染地标列表
            renderFootprintList(checkIns);

            // 渲染徽章墙
            renderBadgeWall(checkedCount);

            // 更新Tab徽章
            updateTabBadge(checkedCount);
        }

        function setElText(id, text) {
            var el = document.getElementById(id);
            if (el) el.textContent = text;
        }

        function renderFootprintSVG(checkIns) {
            var wrap = document.getElementById('fp-svg-wrap');
            if (!wrap) {
                console.warn('[WUT Footprint] fp-svg-wrap 元素不存在');
                return;
            }
            console.log('[WUT Footprint] renderFootprintSVG 开始, checkIns:', JSON.stringify(checkIns));

            var checkedSet = {};
            checkIns.forEach(function(c) { checkedSet[c] = true; });

            // SVG画布尺寸
            var W = 400, H = 300;

            // 校园轮廓路径（简化的南湖校区形状）
            var campusPath = 'M40,20 L360,15 L380,60 L370,140 L350,200 L300,260 L200,280 L100,270 L50,220 L20,140 L25,60 Z';

            // 构建地标点HTML
            var pointsHtml = '';
            var checkedPoints = [];
            var uncheckedPoints = [];

            Object.keys(FP_LOCATIONS).forEach(function(locId) {
                var loc = FP_LOCATIONS[locId];
                var isChecked = !!checkedSet[locId];
                var cx = loc.x * W / 100;
                var cy = loc.y * H / 100;
                var cls = isChecked ? 'fp-point checked' : 'fp-point unchecked';
                var fill = isChecked ? '#C9A86C' : '#E8EDF3';
                var stroke = isChecked ? '#C9A86C' : '#C8D1DC';

                pointsHtml += '<g class="' + cls + '" data-id="' + locId + '" title="' + loc.name + '">'
                    + '<circle class="ring" cx="' + cx + '" cy="' + cy + '" r="12" fill="none" stroke="' + stroke + '" opacity="0" />'
                    + '<circle cx="' + cx + '" cy='" + cy + '" r="8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2" />'
                    + '<text x="' + cx + '" y="' + (cy - 14) + '" text-anchor="middle" font-size="16">' + loc.icon + '</text>'
                    + '</g>';

                if (isChecked) checkedPoints.push({ x: cx, y: cy });
                else uncheckedPoints.push({ x: cx, y: cy });
            });

            // 构建连线（连接已打卡点，按顺序）
            var linesHtml = '';
            if (checkedPoints.length > 1) {
                var pathD = 'M' + checkedPoints[0].x + ',' + checkedPoints[0].y;
                for (var i = 1; i < checkedPoints.length; i++) {
                    pathD += ' L' + checkedPoints[i].x + ',' + checkedPoints[i].y;
                }
                linesHtml = '<path class="fp-line" d="' + pathD + '" />';
            }

            wrap.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg">'
                + '<defs>'
                + '<linearGradient id="fp-campus-grad" x1="0%" y1="0%" x2="100%" y2="100%">'
                + '<stop offset="0%" style="stop-color:#EBF3FB;stop-opacity:0.8" />'
                + '<stop offset="100%" style="stop-color:#D6E8F7;stop-opacity:0.6" />'
                + '</linearGradient>'
                + '</defs>'
                + '<path d="' + campusPath + '" fill="url(#fp-campus-grad)" stroke="#4A90D9" stroke-width="1.5" stroke-opacity="0.25" rx="12" />'
                + linesHtml
                + pointsHtml
                + '</svg>';
        }

        function renderFootprintList(checkIns) {
            var grid = document.getElementById('fp-list-grid');
            if (!grid) {
                console.warn('[WUT Footprint] fp-list-grid 元素不存在');
                return;
            }
            console.log('[WUT Footprint] renderFootprintList 开始');

            var checkedSet = {};
            checkIns.forEach(function(c) { checkedSet[c] = true; });

            var html = '';
            Object.keys(FP_LOCATIONS).forEach(function(locId) {
                var loc = FP_LOCATIONS[locId];
                var isChecked = !!checkedSet[locId];
                var cls = isChecked ? 'fp-card checked' : 'fp-card unchecked';
                var timeHtml = '';

                if (isChecked && checkIns.indexOf(locId) >= 0) {
                    timeHtml = '<div class="fp-card-time">已打卡</div>';
                }

                html += '<div class="' + cls + '">'
                    + '<div class="fp-card-icon">' + loc.icon + '</div>'
                    + '<div class="fp-card-name">' + loc.name + '</div>'
                    + timeHtml
                    + '</div>';
            });

            grid.innerHTML = html;
        }

        function renderBadgeWall(checkedCount) {
            var grid = document.getElementById('fp-badges-grid');
            if (!grid) {
                console.warn('[WUT Footprint] fp-badges-grid 元素不存在');
                return;
            }
            console.log('[WUT Footprint] renderBadgeWall 开始, checkedCount:', checkedCount);

            var html = '';
            FP_BADGES.forEach(function(badge) {
                var earned = badge.condition(checkedCount);
                var rowCls = earned ? 'fp-badge-row' : 'fp-badge-row locked';
                var statusCls = earned ? 'fp-badge-status earned' : 'fp-badge-status locked';
                var statusText = earned ? '已获得' : '未解锁';

                html += '<div class="' + rowCls + '">'
                    + '<div class="fp-badge-icon">' + badge.icon + '</div>'
                    + '<div class="fp-badge-info">'
                    + '<div class="fp-badge-name">' + badge.name + '</div>'
                    + '<div class="fp-badge-desc">' + badge.desc + '</div>'
                    + '</div>'
                    + '<div class="' + statusCls + '">' + statusText + '</div>'
                    + '</div>';
            });

            grid.innerHTML = html;
        }

        function updateTabBadge(count) {
            var badge = document.getElementById('tab-badge-footprint');
            if (badge) {
                if (count > 0) {
                    badge.style.display = 'flex';
                    badge.textContent = count;
                } else {
                    badge.style.display = 'none';
                }
            }
        }

        // ========== 个人中心面板 ==========

        function refreshProfileData() {
            if (!AppState.currentUser) return;
            var user = AppState.currentUser;
            var checkIns = user.checkIns || [];
            var chatCount = AppState.chatMessageCount || 0;

            // 基本信息填充
            setElText('pf-avatar', user.avatar || '新');
            setElText('pf-nickname', user.nickname || '新同学');
            setElText('pf-title-tag', user.title || '初来乍到');
            setElText('pf-id', '学号：' + (AppState.currentUserId || ''));

            // 统计数据
            setElText('pf-stat-checkin', checkIns.length);
            setElText('pf-stat-chat', chatCount);

            // 计算获得徽章数
            var badgeCount = 0;
            FP_BADGES.forEach(function(b) {
                if (b.condition(checkIns.length)) badgeCount++;
            });
            setElText('pf-stat-badge', badgeCount);

            // 夜间模式开关状态同步
            syncNightSwitch();
        }

        function syncNightSwitch() {
            var sw = document.getElementById('pf-night-switch');
            var desc = document.getElementById('pf-night-desc');
            if (!sw || !desc) return;

            if (NightMode && NightMode.active) {
                sw.classList.add('on');
                desc.textContent = '当前：夜游模式';
            } else {
                sw.classList.remove('on');
                desc.textContent = '当前：日间模式';
            }
        }

        function initProfileEvents() {
            // 夜间模式开关
            var nightSwitch = document.getElementById('pf-night-switch');
            if (nightSwitch) {
                nightSwitch.addEventListener('click', function() {
                    if (NightMode && NightMode.active) {
                        // 关闭夜间模式
                        if (typeof skipNightMode === 'function') skipNightMode();
                    } else {
                        // 手动开启夜间模式
                        if (typeof enterNightMode === 'function') enterNightMode();
                    }
                    syncNightSwitch();
                });
            }

            console.log('[WUT Profile] 个人中心事件已绑定');
        }

        // 监听DOM加载完成
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', onAppInit);
        } else {
            onAppInit();
        }
    
    