// 솔루션 통합 시스템 시각화 클래스
class SolutionsIntegrationAnimation {
    constructor(canvasId) {
        this.canvasId = canvasId;
        this.container = document.getElementById(canvasId);
        this.isDestroyed = false;
        this.animationId = null;
        
        // 시스템 요소들
        this.centralPlatform = null;
        this.solutionModules = [];
        this.connections = [];
        this.dataFlows = [];
        this.textLabels = [];
        
        // 솔루션 모듈 정의
        this.solutions = [
            { name: '센서설치', desc: '산업용센서', color: 0x4a90e2 },
            { name: '회전문설치', desc: '출입통제', color: 0x50e3c2 },
            { name: '컨베이어설치', desc: '인버터포함', color: 0xff6c25 },
            { name: '자동화설치', desc: '공정라인', color: 0x7ed321 },
            { name: '제어반설치', desc: 'PLC시스템', color: 0xf5a623 },
            { name: '전기설치', desc: '배선공사', color: 0xd0021b },
            { name: '시운전', desc: '테스트운영', color: 0x9013fe },
            { name: 'A/S', desc: '사후관리', color: 0xb8e986 }
        ];
        
        if (this.container) {
            this.init();
        }
    }
    
    init() {
        try {
            // 기본 씬 설정 - 어두운 기술적 배경
            this.scene = new THREE.Scene();
            this.scene.background = new THREE.Color(0x0a0a1a);
            
            // 카메라 설정
            this.camera = new THREE.PerspectiveCamera(
                75,
                this.container.clientWidth / this.container.clientHeight,
                0.1,
                1000
            );
            this.camera.position.set(0, 8, 18);
            this.camera.lookAt(0, 0, 0);
            
            // 렌더러 설정
            this.renderer = new THREE.WebGLRenderer({ antialias: true });
            this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
            this.container.appendChild(this.renderer.domElement);
            
            // 조명 설정
            this.setupLights();
            
            // 통합 시스템 생성
            this.createIntegrationSystem();
            
            // 데이터 흐름 생성
            this.createDataFlows();
            
            // 텍스트 라벨 생성
            this.createTextLabels();
            
            // 리사이즈 이벤트
            this.resizeHandler = () => this.onWindowResize();
            window.addEventListener('resize', this.resizeHandler);
            
            // 애니메이션 시작
            this.animate();
            
        } catch (error) {
            console.error('SolutionsIntegrationAnimation 초기화 오류:', error);
        }
    }
    
    setupLights() {
        // 환경광
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        this.scene.add(ambientLight);
        
        // 중앙 플랫폼 조명
        const centralLight = new THREE.PointLight(0xff6c25, 2.0, 50);
        centralLight.position.set(0, 0, 0);
        this.scene.add(centralLight);
        
        // 추가 조명들
        const topLight = new THREE.DirectionalLight(0x666666, 0.8);
        topLight.position.set(0, 20, 0);
        this.scene.add(topLight);
        
        const sideLight = new THREE.DirectionalLight(0x333366, 0.4);
        sideLight.position.set(15, 5, 15);
        this.scene.add(sideLight);
    }
    
    createIntegrationSystem() {
        // 중앙 통합 플랫폼 생성
        this.createCentralPlatform();
        
        // 솔루션 모듈들 생성
        this.createSolutionModules();
        
        // 연결선 생성
        this.createConnections();
    }
    
    createCentralPlatform() {
        // 중앙 플랫폼 - 산업용 제어반 형태의 복합 구조
        const platformGroup = new THREE.Group();
        
        // 메인 제어반 본체 (큐브 형태)
        const cabinetGeometry = new THREE.BoxGeometry(4, 3, 2);
        const cabinetMaterial = new THREE.MeshPhongMaterial({
            color: 0x2a2a2a,
            emissive: 0x111111,
            emissiveIntensity: 0.1,
            shininess: 30
        });
        const cabinet = new THREE.Mesh(cabinetGeometry, cabinetMaterial);
        platformGroup.add(cabinet);
        
        // 제어반 문 (열리는 효과)
        const doorGeometry = new THREE.BoxGeometry(0.1, 2.8, 1.8);
        const doorMaterial = new THREE.MeshPhongMaterial({
            color: 0x1a1a1a,
            emissive: 0x0a0a0a,
            emissiveIntensity: 0.05,
            shininess: 20
        });
        const door = new THREE.Mesh(doorGeometry, doorMaterial);
        door.position.set(2.05, 0, 0);
        platformGroup.add(door);
        
        // 제어반 상단 패널
        const panelGeometry = new THREE.BoxGeometry(4.2, 0.3, 2.2);
        const panelMaterial = new THREE.MeshPhongMaterial({
            color: 0x333333,
            emissive: 0x222222,
            emissiveIntensity: 0.2,
            shininess: 50
        });
        const panel = new THREE.Mesh(panelGeometry, panelMaterial);
        panel.position.set(0, 1.65, 0);
        platformGroup.add(panel);
        
        // 중앙 코어 (핵심 제어 시스템)
        const coreGeometry = new THREE.SphereGeometry(1.2, 24, 24);
        const coreMaterial = new THREE.MeshPhongMaterial({
            color: 0xff6c25,
            emissive: 0xff6c25,
            emissiveIntensity: 0.4,
            shininess: 100
        });
        const core = new THREE.Mesh(coreGeometry, coreMaterial);
        core.position.set(0, 0, 0);
        platformGroup.add(core);
        
        // 코어 주변 링 (에너지 링)
        const energyRingGeometry = new THREE.TorusGeometry(1.8, 0.15, 12, 50);
        const energyRingMaterial = new THREE.MeshPhongMaterial({
            color: 0xff6c25,
            emissive: 0xff6c25,
            emissiveIntensity: 0.6,
            shininess: 80,
            transparent: true,
            opacity: 0.8
        });
        const energyRing1 = new THREE.Mesh(energyRingGeometry, energyRingMaterial);
        const energyRing2 = new THREE.Mesh(energyRingGeometry, energyRingMaterial);
        energyRing2.rotation.x = Math.PI / 2;
        const energyRing3 = new THREE.Mesh(energyRingGeometry, energyRingMaterial);
        energyRing3.rotation.z = Math.PI / 2;
        
        platformGroup.add(energyRing1);
        platformGroup.add(energyRing2);
        platformGroup.add(energyRing3);
        
        // 제어반 하단 베이스
        const baseGeometry = new THREE.BoxGeometry(4.5, 0.4, 2.5);
        const baseMaterial = new THREE.MeshPhongMaterial({
            color: 0x444444,
            emissive: 0x222222,
            emissiveIntensity: 0.1,
            shininess: 40
        });
        const base = new THREE.Mesh(baseGeometry, baseMaterial);
        base.position.set(0, -1.7, 0);
        platformGroup.add(base);
        
        // 제어반 측면 패널들
        const sidePanelGeometry = new THREE.BoxGeometry(0.2, 2.5, 2);
        const sidePanelMaterial = new THREE.MeshPhongMaterial({
            color: 0x3a3a3a,
            emissive: 0x1a1a1a,
            emissiveIntensity: 0.1,
            shininess: 25
        });
        
        const leftPanel = new THREE.Mesh(sidePanelGeometry, sidePanelMaterial);
        leftPanel.position.set(-2.1, 0, 0);
        platformGroup.add(leftPanel);
        
        const rightPanel = new THREE.Mesh(sidePanelGeometry, sidePanelMaterial);
        rightPanel.position.set(2.1, 0, 0);
        platformGroup.add(rightPanel);
        
        // 제어반 상단 LED 표시등들
        for (let i = 0; i < 6; i++) {
            const ledGeometry = new THREE.SphereGeometry(0.08, 8, 8);
            const ledMaterial = new THREE.MeshPhongMaterial({
                color: 0x00ff00,
                emissive: 0x00ff00,
                emissiveIntensity: 0.8,
                shininess: 100
            });
            const led = new THREE.Mesh(ledGeometry, ledMaterial);
            led.position.set(-2 + i * 0.8, 1.8, 0.8);
            platformGroup.add(led);
        }
        
        // 제어반 하단 연결 포트들
        for (let i = 0; i < 4; i++) {
            const portGeometry = new THREE.CylinderGeometry(0.1, 0.1, 0.3, 8);
            const portMaterial = new THREE.MeshPhongMaterial({
                color: 0x666666,
                emissive: 0x333333,
                emissiveIntensity: 0.2,
                shininess: 60
            });
            const port = new THREE.Mesh(portGeometry, portMaterial);
            port.rotation.z = Math.PI / 2;
            port.position.set(-1.5 + i * 1, -1.9, 0.5);
            platformGroup.add(port);
        }
        
        this.centralPlatform = {
            group: platformGroup,
            core: core,
            energyRings: [energyRing1, energyRing2, energyRing3],
            door: door,
            cabinet: cabinet,
            panel: panel,
            leds: []
        };
        
        // LED 참조 저장
        for (let i = 0; i < 6; i++) {
            this.centralPlatform.leds.push(platformGroup.children[platformGroup.children.length - 6 + i]);
        }
        
        this.scene.add(platformGroup);
    }
    
    createSolutionModules() {
        const radius = 9; // 중앙에서 모듈들까지의 거리
        
        this.solutions.forEach((solution, i) => {
            const angle = (i / this.solutions.length) * Math.PI * 2;
            const height = Math.sin(i * 0.7) * 2; // 높이 변화
            
            // 모듈 컨테이너 그룹
            const moduleGroup = new THREE.Group();
            
            // 메인 모듈 큐브
            const cubeGeometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
            const cubeMaterial = new THREE.MeshPhongMaterial({
                color: solution.color,
                emissive: solution.color,
                emissiveIntensity: 0.1,
                shininess: 60
            });
            const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
            moduleGroup.add(cube);
            
            // 모듈 액센트 (작은 구체들)
            for (let j = 0; j < 4; j++) {
                const accentGeometry = new THREE.SphereGeometry(0.2, 8, 8);
                const accentMaterial = new THREE.MeshPhongMaterial({
                    color: solution.color,
                    emissive: solution.color,
                    emissiveIntensity: 0.4
                });
                const accent = new THREE.Mesh(accentGeometry, accentMaterial);
                const accentAngle = (j / 4) * Math.PI * 2;
                accent.position.set(
                    Math.cos(accentAngle) * 1.2,
                    Math.sin(accentAngle) * 1.2,
                    0
                );
                moduleGroup.add(accent);
            }
            
            moduleGroup.position.set(
                Math.cos(angle) * radius,
                height,
                Math.sin(angle) * radius
            );
            
            this.solutionModules.push({
                group: moduleGroup,
                cube: cube,
                baseAngle: angle,
                baseHeight: height,
                radius: radius,
                speed: 0.2 + Math.random() * 0.1,
                solution: solution,
                pulsePhase: Math.random() * Math.PI * 2
            });
            
            this.scene.add(moduleGroup);
        });
    }
    
    createConnections() {
        // 중앙 플랫폼에서 각 솔루션 모듈로 연결선
        this.solutionModules.forEach(module => {
            const points = [
                new THREE.Vector3(0, 0, 0), // 중앙
                new THREE.Vector3().copy(module.group.position) // 모듈
            ];
            
            const geometry = new THREE.BufferGeometry().setFromPoints(points);
            const material = new THREE.LineBasicMaterial({
                color: 0xff6c25,
                transparent: true,
                opacity: 0.6
            });
            
            const line = new THREE.Line(geometry, material);
            this.connections.push({
                line: line,
                module: module
            });
            
            this.scene.add(line);
        });
        
        // 모듈 간 상호 연결선 (일부만)
        for (let i = 0; i < this.solutionModules.length; i++) {
            const nextIndex = (i + 2) % this.solutionModules.length;
            const module1 = this.solutionModules[i];
            const module2 = this.solutionModules[nextIndex];
            
            const points = [
                new THREE.Vector3().copy(module1.group.position),
                new THREE.Vector3().copy(module2.group.position)
            ];
            
            const geometry = new THREE.BufferGeometry().setFromPoints(points);
            const material = new THREE.LineBasicMaterial({
                color: 0x4488cc,
                transparent: true,
                opacity: 0.3
            });
            
            const line = new THREE.Line(geometry, material);
            this.connections.push({
                line: line,
                module: module1,
                secondary: module2
            });
            
            this.scene.add(line);
        }
    }
    
    createDataFlows() {
        // 데이터 흐름을 위한 파티클 시스템
        const particleCount = 60;
        const geometry = new THREE.BufferGeometry();
        const positions = [];
        const colors = [];
        const velocities = [];
        
        for (let i = 0; i < particleCount; i++) {
            // 랜덤 위치 (중앙 근처에서 시작)
            positions.push(
                (Math.random() - 0.5) * 4,
                (Math.random() - 0.5) * 4,
                (Math.random() - 0.5) * 4
            );
            
            // 데이터 흐름 색상 (주황색/파란색 계열)
            const isOrange = Math.random() > 0.5;
            if (isOrange) {
                colors.push(1, 0.4, 0.1); // 주황색
            } else {
                colors.push(0.2, 0.6, 1); // 파란색
            }
            
            // 속도 벡터
            velocities.push(
                (Math.random() - 0.5) * 0.02,
                (Math.random() - 0.5) * 0.02,
                (Math.random() - 0.5) * 0.02
            );
        }
        
        geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
        
        const material = new THREE.PointsMaterial({
            size: 0.4,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });
        
        this.dataFlows = {
            points: new THREE.Points(geometry, material),
            velocities: velocities
        };
        
        this.scene.add(this.dataFlows.points);
    }
    
    createTextLabels() {
        // 각 솔루션 모듈에 대한 텍스트 라벨 생성
        this.solutionModules.forEach((module, index) => {
            // 캔버스를 사용하여 텍스트 텍스처 생성
            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d');
            canvas.width = 400;
            canvas.height = 100;
            
            // 배경
            context.fillStyle = 'rgba(0, 0, 0, 0.8)';
            context.fillRect(0, 0, canvas.width, canvas.height);
            
            // 테두리
            context.strokeStyle = `#${module.solution.color.toString(16).padStart(6, '0')}`;
            context.lineWidth = 2;
            context.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);
            
            // 메인 텍스트
            context.fillStyle = '#ffffff';
            context.font = 'bold 28px Arial';
            context.textAlign = 'center';
            context.fillText(module.solution.name, canvas.width / 2, 35);
            
            // 설명 텍스트
            context.font = '18px Arial';
            context.fillStyle = '#cccccc';
            context.fillText(module.solution.desc, canvas.width / 2, 65);
            
            // 텍스처 생성
            const texture = new THREE.CanvasTexture(canvas);
            texture.needsUpdate = true;
            
            // 스프라이트 재질 생성
            const spriteMaterial = new THREE.SpriteMaterial({
                map: texture,
                transparent: true,
                opacity: 0.9
            });
            
            // 스프라이트 생성
            const sprite = new THREE.Sprite(spriteMaterial);
            sprite.scale.set(5, 1.25, 1);
            
            // 모듈 위쪽에 위치
            const angle = module.baseAngle;
            const labelRadius = module.radius + 1;
            sprite.position.set(
                Math.cos(angle) * labelRadius,
                module.baseHeight + 2.5,
                Math.sin(angle) * labelRadius
            );
            
            this.textLabels.push({
                sprite: sprite,
                module: module,
                baseAngle: angle,
                labelRadius: labelRadius
            });
            
            this.scene.add(sprite);
        });
    }
    
    animate() {
        if (this.isDestroyed) return;
        
        try {
            this.animationId = requestAnimationFrame(() => this.animate());
            
            const time = Date.now() * 0.001;
            
            // 중앙 플랫폼 애니메이션
            if (this.centralPlatform) {
                this.centralPlatform.core.rotation.y = time * 0.5;
                
                // 에너지 링 회전
                this.centralPlatform.energyRings.forEach((ring, i) => {
                    ring.rotation.y = time * (0.3 + i * 0.1);
                    ring.rotation.x += 0.005;
                });
                
                // 코어 펄스 효과
                const pulse = 1 + Math.sin(time * 2) * 0.1;
                this.centralPlatform.core.scale.setScalar(pulse);
                
                // 제어반 문 열림 효과
                this.centralPlatform.door.rotation.y = Math.sin(time * 0.5) * 0.3;
                
                // LED 깜빡임 효과
                this.centralPlatform.leds.forEach((led, i) => {
                    const blinkPhase = time * 2 + i * 0.5;
                    const intensity = 0.3 + Math.sin(blinkPhase) * 0.7;
                    led.material.emissiveIntensity = intensity;
                    
                    // LED 색상 변화 (녹색-주황색)
                    if (Math.sin(blinkPhase) > 0) {
                        led.material.color.setHex(0x00ff00);
                        led.material.emissive.setHex(0x00ff00);
                    } else {
                        led.material.color.setHex(0xff6c25);
                        led.material.emissive.setHex(0xff6c25);
                    }
                });
                
                // 제어반 전체 미세한 떨림 효과 (작동 중인 느낌)
                const vibration = Math.sin(time * 10) * 0.002;
                this.centralPlatform.group.position.x = vibration;
                this.centralPlatform.group.position.z = vibration;
            }
            
            // 솔루션 모듈 애니메이션
            this.solutionModules.forEach((module, index) => {
                const currentAngle = module.baseAngle + time * module.speed;
                const bobbing = Math.sin(time * 1.5 + module.pulsePhase) * 0.8;
                
                module.group.position.set(
                    Math.cos(currentAngle) * module.radius,
                    module.baseHeight + bobbing,
                    Math.sin(currentAngle) * module.radius
                );
                
                module.cube.rotation.x = time * 0.6;
                module.cube.rotation.y = time * 0.4;
                
                // 모듈 펄스 효과
                const modulePulse = 1 + Math.sin(time * 3 + module.pulsePhase) * 0.05;
                module.group.scale.setScalar(modulePulse);
            });
            
            // 텍스트 라벨 위치 업데이트
            this.textLabels.forEach(label => {
                const currentAngle = label.baseAngle + time * label.module.speed;
                const bobbing = Math.sin(time * 1.5 + label.module.pulsePhase) * 0.8;
                
                label.sprite.position.set(
                    Math.cos(currentAngle) * label.labelRadius,
                    label.module.baseHeight + bobbing + 2.5,
                    Math.sin(currentAngle) * label.labelRadius
                );
                
                label.sprite.lookAt(this.camera.position);
            });
            
            // 연결선 업데이트
            this.connections.forEach(conn => {
                if (conn.secondary) {
                    // 모듈 간 연결선
                    const points = [
                        new THREE.Vector3().copy(conn.module.group.position),
                        new THREE.Vector3().copy(conn.secondary.group.position)
                    ];
                    conn.line.geometry.setFromPoints(points);
                    conn.line.material.opacity = 0.2 + Math.sin(time * 2) * 0.1;
                } else {
                    // 중앙-모듈 연결선
                    const points = [
                        new THREE.Vector3(0, 0, 0),
                        new THREE.Vector3().copy(conn.module.group.position)
                    ];
                    conn.line.geometry.setFromPoints(points);
                    conn.line.material.opacity = 0.4 + Math.sin(time * 3 + conn.module.pulsePhase) * 0.2;
                }
            });
            
            // 데이터 흐름 애니메이션
            if (this.dataFlows) {
                const positions = this.dataFlows.points.geometry.attributes.position.array;
                const velocities = this.dataFlows.velocities;
                
                for (let i = 0; i < positions.length; i += 3) {
                    positions[i] += velocities[i] * (1 + Math.sin(time * 2) * 0.5);
                    positions[i + 1] += velocities[i + 1] * (1 + Math.cos(time * 2) * 0.5);
                    positions[i + 2] += velocities[i + 2] * (1 + Math.sin(time * 1.5) * 0.5);
                    
                    // 경계 체크 및 리셋
                    if (Math.abs(positions[i]) > 15 || Math.abs(positions[i + 1]) > 15 || Math.abs(positions[i + 2]) > 15) {
                        positions[i] = (Math.random() - 0.5) * 4;
                        positions[i + 1] = (Math.random() - 0.5) * 4;
                        positions[i + 2] = (Math.random() - 0.5) * 4;
                    }
                }
                
                this.dataFlows.points.geometry.attributes.position.needsUpdate = true;
                this.dataFlows.points.rotation.y = time * 0.1;
            }
            
            // 카메라 부드러운 움직임
            this.camera.position.x = Math.cos(time * 0.08) * 18;
            this.camera.position.z = Math.sin(time * 0.08) * 18;
            this.camera.position.y = 8 + Math.sin(time * 0.05) * 2;
            this.camera.lookAt(0, 0, 0);
            
            this.renderer.render(this.scene, this.camera);
        } catch (error) {
            console.error('SolutionsIntegrationAnimation 애니메이션 오류:', error);
        }
    }
    
    onWindowResize() {
        if (this.isDestroyed || !this.container) return;
        
        try {
            this.camera.aspect = this.container.clientWidth / this.container.clientHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        } catch (error) {
            console.error('SolutionsIntegrationAnimation 리사이즈 오류:', error);
        }
    }
    
    destroy() {
        this.isDestroyed = true;
        
        try {
            if (this.animationId) {
                cancelAnimationFrame(this.animationId);
            }
            
            if (this.resizeHandler) {
                window.removeEventListener('resize', this.resizeHandler);
            }
            
            if (this.renderer && this.container && this.renderer.domElement) {
                this.container.removeChild(this.renderer.domElement);
            }
            
            if (this.scene) {
                this.scene.clear();
            }
        } catch (error) {
            console.error('SolutionsIntegrationAnimation 정리 오류:', error);
        }
    }
} 