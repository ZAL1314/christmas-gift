'use strict';

/** 参考视频中的金色菱形顶饰与可随粒子散开的立体照片卡片。 */
class 视频同款装饰 {
    /**
     * @param {THREE.Scene} 场景对象 三维场景
     * @param {Object} 配置对象 树高、底半径等配置
     */
    constructor(场景对象, 配置对象) {
        this.场景 = 场景对象;
        this.配置 = 配置对象;
        this.卡片列表 = [];
        this.照片版本 = 0;
        this.组 = new THREE.Group();
        this.金色侧材质 = new THREE.MeshBasicMaterial({ color: '#b87a0b' });
        this.临时矩阵 = new THREE.Matrix4();
        this.临时四元数 = new THREE.Quaternion();
        this.临时缩放 = new THREE.Vector3();
        this.创建顶部菱形();
        this.创建浮动卡片();
        this.创建彩球();
        this.场景.add(this.组);
    }

    /** 创建视频中纯金色的菱形顶饰。
     * @returns {void}
     */
    创建顶部菱形() {
        const 几何体 = new THREE.BoxGeometry(0.62, 0.62, 0.09);
        const 材质 = new THREE.MeshBasicMaterial({ color: '#ffd426', toneMapped: false });
        this.顶部菱形 = new THREE.Mesh(几何体, 材质);
        this.顶部菱形.rotation.z = Math.PI / 4;
        this.顶部菱形.position.set(0, this.配置.树底偏移 + this.配置.树高 + 0.35, 0);
        this.组.add(this.顶部菱形);
    }

    /** 生成带金色相框的照片贴图；无照片时绘制简洁的金色卡片。
     * @param {HTMLImageElement|null} 图片 用户照片
     * @param {number} 序号 卡片序号
     * @returns {THREE.CanvasTexture} 卡片贴图
     */
    创建卡片贴图(图片, 序号) {
        const 画布 = document.createElement('canvas');
        画布.width = 256;
        画布.height = 320;
        const 画笔 = 画布.getContext('2d');
        const 金色渐变 = 画笔.createLinearGradient(0, 0, 256, 320);
        金色渐变.addColorStop(0, '#fff07a');
        金色渐变.addColorStop(0.38, '#d99a12');
        金色渐变.addColorStop(1, '#7f4904');
        画笔.fillStyle = 金色渐变;
        画笔.fillRect(0, 0, 256, 320);

        const 内框 = { 横: 15, 纵: 15, 宽: 226, 高: 264 };
        画笔.save();
        画笔.beginPath();
        画笔.rect(内框.横, 内框.纵, 内框.宽, 内框.高);
        画笔.clip();
        if (图片) {
            const 缩放 = Math.max(内框.宽 / 图片.width, 内框.高 / 图片.height);
            const 宽 = 图片.width * 缩放;
            const 高 = 图片.height * 缩放;
            画笔.drawImage(图片, 内框.横 + (内框.宽 - 宽) / 2, 内框.纵 + (内框.高 - 高) / 2, 宽, 高);
        } else {
            const 底色 = 画笔.createRadialGradient(128, 118, 8, 128, 140, 180);
            底色.addColorStop(0, 序号 % 3 === 0 ? '#765409' : '#263020');
            底色.addColorStop(1, '#090b09');
            画笔.fillStyle = 底色;
            画笔.fillRect(内框.横, 内框.纵, 内框.宽, 内框.高);
            画笔.strokeStyle = '#f8ce45';
            画笔.fillStyle = '#f8ce45';
            画笔.lineWidth = 4;
            if (序号 % 2 === 0) {
                for (let 层 = 0; 层 < 3; 层++) {
                    const 顶 = 66 + 层 * 48;
                    const 半宽 = 34 + 层 * 24;
                    画笔.beginPath();
                    画笔.moveTo(128, 顶);
                    画笔.lineTo(128 - 半宽, 顶 + 72);
                    画笔.lineTo(128 + 半宽, 顶 + 72);
                    画笔.closePath();
                    画笔.fill();
                }
                画笔.fillRect(122, 210, 12, 30);
            } else {
                画笔.translate(128, 142);
                for (let 枝 = 0; 枝 < 6; 枝++) {
                    画笔.rotate(Math.PI / 3);
                    画笔.beginPath();
                    画笔.moveTo(0, 0);
                    画笔.lineTo(0, -78);
                    画笔.moveTo(0, -44);
                    画笔.lineTo(-20, -62);
                    画笔.moveTo(0, -44);
                    画笔.lineTo(20, -62);
                    画笔.stroke();
                }
            }
        }
        画笔.restore();
        画笔.fillStyle = '#fff2a5';
        画笔.font = '16px Georgia';
        画笔.textAlign = 'center';
        画笔.fillText('MERRY CHRISTMAS', 128, 302);
        const 贴图 = new THREE.CanvasTexture(画布);
        贴图.encoding = THREE.sRGBEncoding;
        return 贴图;
    }

    /** 在树冠与球形散开空间中建立三十六张立体照片卡。
     * @returns {void}
     */
    创建浮动卡片() {
        const 几何体 = new THREE.BoxGeometry(0.68, 0.84, 0.045);
        for (let 序号 = 0; 序号 < 36; 序号++) {
            const 占位贴图 = this.创建卡片贴图(null, 序号);
            const 正面材质 = new THREE.MeshBasicMaterial({ map: 占位贴图 });
            const 材质组 = [this.金色侧材质, this.金色侧材质, this.金色侧材质, this.金色侧材质, 正面材质, this.金色侧材质];
            const 网格 = new THREE.Mesh(几何体, 材质组);

            const 高度比例 = Math.random();
            const 角度 = Math.random() * Math.PI * 2;
            const 半径 = this.配置.底半径 * Math.pow(1 - 高度比例, 1.08) * (0.72 + Math.random() * 0.34);
            const 聚集位置 = new THREE.Vector3(
                Math.cos(角度) * 半径,
                this.配置.树底偏移 + 高度比例 * this.配置.树高,
                Math.sin(角度) * 半径
            );

            const 球角 = Math.random() * Math.PI * 2;
            const 垂直 = Math.random() * 2 - 1;
            const 水平 = Math.sqrt(1 - 垂直 * 垂直);
            const 散开半径 = Math.cbrt(Math.random()) * 6.6;
            const 散开位置 = new THREE.Vector3(
                Math.cos(球角) * 水平 * 散开半径 * 1.2,
                this.配置.注视高度 + 垂直 * 散开半径,
                Math.sin(球角) * 水平 * 散开半径 * 0.72
            );
            const 卡片 = {
                网格,
                正面材质,
                占位贴图,
                聚集位置,
                散开位置,
                聚集缩放: 0.28 + Math.random() * 0.2,
                散开缩放: 0.8 + Math.random() * 0.65,
                相位: Math.random() * Math.PI * 2,
                横转: (Math.random() - 0.5) * 2.4,
                纵转: (Math.random() - 0.5) * 5.5,
                侧转: (Math.random() - 0.5) * 2.8
            };
            网格.position.copy(聚集位置);
            网格.scale.setScalar(卡片.聚集缩放);
            this.卡片列表.push(卡片);
            this.组.add(网格);
        }
    }

    /** 创建视频中具有清晰轮廓的立体金红圆球。
     * @returns {void}
     */
    创建彩球() {
        const 总数 = 230;
        const 几何体 = new THREE.SphereGeometry(1, 10, 8);
        const 材质 = new THREE.MeshBasicMaterial({ color: '#ffffff' });
        this.彩球 = new THREE.InstancedMesh(几何体, 材质, 总数);
        this.彩球.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        this.彩球数据 = [];
        for (let 序号 = 0; 序号 < 总数; 序号++) {
            const 高度比例 = Math.random();
            const 角度 = Math.random() * Math.PI * 2;
            const 半径 = this.配置.底半径 * Math.pow(1 - 高度比例, 1.08) * (0.93 + Math.random() * 0.15);
            const 聚集位置 = new THREE.Vector3(
                Math.cos(角度) * 半径,
                this.配置.树底偏移 + 高度比例 * this.配置.树高,
                Math.sin(角度) * 半径
            );
            const 球角 = Math.random() * Math.PI * 2;
            const 垂直 = Math.random() * 2 - 1;
            const 水平 = Math.sqrt(1 - 垂直 * 垂直);
            const 散开半径 = Math.cbrt(Math.random()) * 6.4;
            const 散开位置 = new THREE.Vector3(
                Math.cos(球角) * 水平 * 散开半径 * 1.18,
                this.配置.注视高度 + 垂直 * 散开半径,
                Math.sin(球角) * 水平 * 散开半径 * 0.74
            );
            const 是红球 = 序号 % 4 === 0;
            const 大小 = 是红球 ? 0.085 + Math.random() * 0.055 : 0.055 + Math.random() * 0.075;
            this.彩球数据.push({ 聚集位置, 散开位置, 大小, 是红球, 相位: Math.random() * Math.PI * 2 });
            this.彩球.setColorAt(序号, new THREE.Color(是红球 ? '#ed1525' : (序号 % 3 === 0 ? '#fff06a' : '#ffc51c')));
        }
        if (this.彩球.instanceColor) {
            this.彩球.instanceColor.needsUpdate = true;
        }
        this.组.add(this.彩球);
    }

    /** 更新卡片在树形与球形粒子云之间的位置、旋转和大小。
     * @param {number} 时间 动画时间
     * @param {number} 散开程度 0 为回聚，1 为完全散开
     * @returns {void}
     */
    更新(时间, 散开程度) {
        const 进度 = 散开程度 * 散开程度 * (3 - 2 * 散开程度);
        for (const 卡片 of this.卡片列表) {
            卡片.网格.position.lerpVectors(卡片.聚集位置, 卡片.散开位置, 进度);
            卡片.网格.position.y += Math.sin(时间 * 0.85 + 卡片.相位) * (0.035 + 进度 * 0.2);
            卡片.网格.rotation.set(
                卡片.横转 * 进度 + Math.sin(时间 * 0.4 + 卡片.相位) * 0.12,
                卡片.纵转 * 进度 + Math.sin(时间 * 0.32 + 卡片.相位) * 0.25,
                卡片.侧转 * 进度
            );
            const 缩放 = 卡片.聚集缩放 + (卡片.散开缩放 - 卡片.聚集缩放) * 进度;
            卡片.网格.scale.setScalar(缩放);
        }
        this.彩球数据.forEach((彩球, 序号) => {
            const 位置 = 彩球.聚集位置.clone().lerp(彩球.散开位置, 进度);
            位置.y += Math.sin(时间 * 0.9 + 彩球.相位) * (0.025 + 进度 * 0.16);
            this.临时缩放.setScalar(彩球.大小);
            this.临时矩阵.compose(位置, this.临时四元数, this.临时缩放);
            this.彩球.setMatrixAt(序号, this.临时矩阵);
        });
        this.彩球.instanceMatrix.needsUpdate = true;
        this.顶部菱形.position.y = this.配置.树底偏移 + this.配置.树高 + 0.35 + Math.sin(时间 * 1.2) * 0.04;
    }

    /** 将用户上传的照片依次应用到浮动卡片。
     * @param {string[]} 照片列表 可访问的图片地址
     * @returns {void}
     */
    设置照片(照片列表) {
        this.照片版本++;
        const 当前版本 = this.照片版本;
        this.卡片列表.forEach((卡片, 序号) => {
            if (照片列表.length === 0) {
                卡片.正面材质.map = 卡片.占位贴图;
                卡片.正面材质.needsUpdate = true;
                return;
            }
            const 图片 = new Image();
            图片.onload = () => {
                if (当前版本 !== this.照片版本) {
                    return;
                }
                const 旧贴图 = 卡片.正面材质.map;
                卡片.正面材质.map = this.创建卡片贴图(图片, 序号);
                卡片.正面材质.needsUpdate = true;
                if (旧贴图 && 旧贴图 !== 卡片.占位贴图) {
                    旧贴图.dispose();
                }
            };
            图片.src = 照片列表[序号 % 照片列表.length];
        });
    }

    /** 跟随主题调整金色相框与顶饰。
     * @param {Object} 主题 当前配色主题
     * @returns {void}
     */
    设置主题(主题) {
        this.金色侧材质.color.set(主题.地面);
        this.顶部菱形.material.color.set(主题.星星);
        this.彩球数据.forEach((彩球, 序号) => {
            const 颜色 = 彩球.是红球 ? 主题.灯带色[1] : (序号 % 3 === 0 ? 主题.树顶 : 主题.星星);
            this.彩球.setColorAt(序号, new THREE.Color(颜色));
        });
        if (this.彩球.instanceColor) {
            this.彩球.instanceColor.needsUpdate = true;
        }
    }
}

window.视频同款装饰 = 视频同款装饰;
