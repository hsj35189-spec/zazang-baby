import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, Dimensions, SafeAreaView, Alert, Animated
} from 'react-native';
import { WebView } from 'react-native-webview';

const { width } = Dimensions.get('window');

const CAM_URL = 'http://100.77.24.3:8889/cam/';
const CAM_USER = 'nobabynocry';
const CAM_PASS = '우리아가';
const CAM_AUTH = 'Basic ' + btoa(unescape(encodeURIComponent(CAM_USER + ':' + CAM_PASS)));

// ─── 아기 캐릭터 ───────────────────────────────────────────
const BabyCharacter = () => (
  <View style={babyStyles.canvas}>
    <View style={babyStyles.shadow} />
    <View style={babyStyles.body}>
      <View style={[babyStyles.button, { top: 20 }]} />
      <View style={[babyStyles.button, { top: 35 }]} />
    </View>
    <View style={[babyStyles.arm, { left: 15, transform: [{ rotate: '-20deg' }] }]} />
    <View style={[babyStyles.arm, { right: 15, transform: [{ rotate: '20deg' }] }]} />
    <View style={[babyStyles.foot, { left: 45 }]} />
    <View style={[babyStyles.foot, { right: 45 }]} />
    <View style={babyStyles.head}>
      <View style={[babyStyles.ear, { left: -12 }]}><View style={babyStyles.earInner} /></View>
      <View style={[babyStyles.ear, { right: -12 }]}><View style={babyStyles.earInner} /></View>
      <View style={babyStyles.hairLeft} />
      <View style={babyStyles.hairRight} />
      <View style={[babyStyles.eye, { left: 28 }]}>
        <View style={babyStyles.pupil} /><View style={babyStyles.eyeGlint1} /><View style={babyStyles.eyeGlint2} />
      </View>
      <View style={[babyStyles.eye, { right: 28 }]}>
        <View style={babyStyles.pupil} /><View style={babyStyles.eyeGlint1} /><View style={babyStyles.eyeGlint2} />
      </View>
      <View style={[babyStyles.blush, { left: 12 }]} />
      <View style={[babyStyles.blush, { right: 12 }]} />
      <View style={babyStyles.nose} />
      <View style={babyStyles.mouth} />
    </View>
    <View style={babyStyles.sproutStem} />
    <View style={[babyStyles.sproutLeaf, { left: 88, transform: [{ rotate: '45deg' }] }]} />
    <View style={[babyStyles.sproutLeaf, { left: 74, transform: [{ rotate: '-45deg' }] }]} />
  </View>
);

const babyStyles = StyleSheet.create({
  canvas: { width: 180, height: 200, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  shadow: { position: 'absolute', bottom: 5, width: 110, height: 10, backgroundColor: '#EAD8C7', opacity: 0.5, borderRadius: 5 },
  body: { position: 'absolute', bottom: 25, width: 100, height: 80, backgroundColor: '#FFECE8', borderRadius: 45, alignItems: 'center' },
  button: { position: 'absolute', width: 7, height: 7, borderRadius: 3.5, backgroundColor: '#FFB5A7' },
  arm: { position: 'absolute', bottom: 45, width: 24, height: 36, backgroundColor: '#FFECE8', borderRadius: 12 },
  foot: { position: 'absolute', bottom: 15, width: 30, height: 30, backgroundColor: '#FFECE8', borderRadius: 15, borderWidth: 3, borderColor: '#FFF5F3' },
  head: { position: 'absolute', top: 25, width: 112, height: 112, backgroundColor: '#FFE5D9', borderRadius: 56, alignItems: 'center', justifyContent: 'center' },
  ear: { position: 'absolute', top: 40, width: 24, height: 24, backgroundColor: '#FFE5D9', borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  earInner: { width: 14, height: 14, backgroundColor: '#FFCBC1', borderRadius: 7 },
  hairLeft: { position: 'absolute', top: 12, left: 45, width: 15, height: 4, backgroundColor: '#8B6347', borderRadius: 2, transform: [{ rotate: '-15deg' }] },
  hairRight: { position: 'absolute', top: 13, left: 56, width: 12, height: 3, backgroundColor: '#8B6347', borderRadius: 1.5, transform: [{ rotate: '15deg' }] },
  eye: { position: 'absolute', top: 45, width: 22, height: 26, backgroundColor: '#fff', borderRadius: 11, justifyContent: 'center', alignItems: 'center' },
  pupil: { width: 16, height: 16, backgroundColor: '#4A3728', borderRadius: 8 },
  eyeGlint1: { position: 'absolute', top: 4, left: 5, width: 7, height: 7, backgroundColor: '#fff', borderRadius: 3.5 },
  eyeGlint2: { position: 'absolute', bottom: 5, right: 5, width: 3, height: 3, backgroundColor: '#fff', borderRadius: 1.5 },
  blush: { position: 'absolute', top: 65, width: 24, height: 14, backgroundColor: '#FFB5A7', opacity: 0.65, borderRadius: 7 },
  nose: { position: 'absolute', top: 68, width: 9, height: 6, backgroundColor: '#F4A57A', borderRadius: 4 },
  mouth: { position: 'absolute', top: 78, width: 14, height: 8, borderBottomWidth: 3, borderColor: '#E07A5F', borderBottomLeftRadius: 7, borderBottomRightRadius: 7 },
  sproutStem: { position: 'absolute', top: 5, width: 3, height: 20, backgroundColor: '#81B29A', borderRadius: 1.5 },
  sproutLeaf: { position: 'absolute', top: 2, width: 16, height: 10, backgroundColor: '#81B29A', borderTopLeftRadius: 8, borderBottomRightRadius: 8 },
});

// ─── 메인 앱 ───────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState('splash');
  const [activeTab, setActiveTab] = useState('home');

  const [name, setName] = useState('도담이');
  const [gender, setGender] = useState('남아');
  const [birthdate, setBirthdate] = useState('2026-01-01');
  const [editName, setEditName] = useState('도담이');
  const [editGender, setEditGender] = useState('남아');
  const [editBirthdate, setEditBirthdate] = useState('2026-01-01');

  const [tipIndex, setTipIndex] = useState(0);
  const tips = [
    "💡 신생아 방 온도는 22~24°C, 습도는 50~60%가 가장 쾌적해요.",
    "💡 아기가 울 때는 배고픔, 기저귀, 영아산통 순서로 체크해 보세요.",
    "💡 수유 후에는 반드시 아기를 세워 10분 이상 등을 쓸어내려 주세요.",
  ];
  useEffect(() => {
    const t = setInterval(() => setTipIndex(p => (p + 1) % tips.length), 5000);
    return () => clearInterval(t);
  }, []);

  const [activeCam, setActiveCam] = useState('일반');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState(0);
  const songs = [
    { title: '자장가 (클래식)', icon: '🎵' },
    { title: '엄마 목소리', icon: '💗' },
    { title: '아빠 목소리', icon: '💙' },
    { title: '빗소리 백색소음', icon: '🌧️' },
  ];

  const [isMobileOn, setIsMobileOn] = useState(false);
  const [rpiConnected, setRpiConnected] = useState(false);
  const [micOn, setMicOn] = useState(false);
  const [speakerOn, setSpeakerOn] = useState(false);
  const [talkMode, setTalkMode] = useState(false);
  const [connectionLog, setConnectionLog] = useState([
    { time: '15:42', type: 'info', msg: '라즈베리파이 신호 대기 중...' },
  ]);

  const [motionAlerts, setMotionAlerts] = useState([]);
  const bannerAnim = useRef(new Animated.Value(-120)).current;
  const [bannerVisible, setBannerVisible] = useState(false);
  const [latestAlert, setLatestAlert] = useState(null);

  const triggerMotionAlert = () => {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}:${String(now.getSeconds()).padStart(2,'0')}`;
    const newAlert = { id: Date.now(), time: timeStr };
    setLatestAlert(newAlert);
    setMotionAlerts(prev => [newAlert, ...prev].slice(0, 20));
    setBannerVisible(true);
    Animated.sequence([
      Animated.spring(bannerAnim, { toValue: 0, useNativeDriver: true }),
      Animated.delay(3000),
      Animated.timing(bannerAnim, { toValue: -120, duration: 300, useNativeDriver: true }),
    ]).start(() => setBannerVisible(false));
  };

  const dismissBanner = () => {
    Animated.timing(bannerAnim, { toValue: -120, duration: 200, useNativeDriver: true }).start(() => setBannerVisible(false));
  };

  const emptyLog = { bedtime: '', wakeTime: '', meals: [''], peeCount: '', poopCount: '', weight: '', temp: '', memo: '' };
  const [bioLog, setBioLog] = useState({ ...emptyLog });
  const [bioHistory, setBioHistory] = useState([
    { date: '06.07', bedtime: '21:30', wakeTime: '06:00', meals: ['06:30','10:00','14:00','18:00'], peeCount: '8', poopCount: '2', weight: '4.2kg', temp: '36.8°C', memo: '컨디션 양호' },
    { date: '06.06', bedtime: '21:00', wakeTime: '05:50', meals: ['06:20','10:10','14:30','18:20'], peeCount: '7', poopCount: '3', weight: '4.1kg', temp: '36.9°C', memo: '' },
  ]);
  const [bioEditing, setBioEditing] = useState(false);

  const saveBioLog = () => {
    const today = new Date();
    const dateStr = `${String(today.getMonth()+1).padStart(2,'0')}.${String(today.getDate()).padStart(2,'0')}`;
    const newEntry = { ...bioLog, date: dateStr };
    setBioHistory(prev => [newEntry, ...prev].slice(0, 14));
    setBioEditing(false);
    Alert.alert('저장 완료', '오늘의 바이오리듬이 기록되었습니다! ✨');
  };

  const handleOpenSettings = () => {
    setEditName(name); setEditGender(gender); setEditBirthdate(birthdate);
    setScreen('settings');
  };
  const handleSaveBabyInfo = () => {
    if (!editName || !editBirthdate) { Alert.alert('오류', '이름과 생년월일을 입력해주세요!'); return; }
    setName(editName); setGender(editGender); setBirthdate(editBirthdate);
    Alert.alert('변경 완료', '아기 프로필이 업데이트되었습니다. ✨');
  };

  const MotionBanner = () => bannerVisible ? (
    <Animated.View style={[s.motionBanner, { transform: [{ translateY: bannerAnim }] }]}>
      <View style={s.motionBannerIcon}><Text style={{ fontSize: 20 }}>🚨</Text></View>
      <View style={{ flex: 1 }}>
        <Text style={s.motionBannerTitle}>움직임 감지됨</Text>
        <Text style={s.motionBannerDesc}>"{name}" 방 · {latestAlert?.time}</Text>
      </View>
      <TouchableOpacity onPress={dismissBanner}><Text style={{ color: '#fff', fontSize: 16, paddingLeft: 8 }}>✕</Text></TouchableOpacity>
    </Animated.View>
  ) : null;

  if (screen === 'splash') return (
    <View style={{ flex: 1 }}>
      <SafeAreaView style={s.splashContainer}>
        <View style={s.splashTop}>
          <Text style={s.splashSub}>AI 기반 신생아 케어</Text>
          <Text style={s.splashTitle}>자장자장{"\n"}우리아가 🌙</Text>
        </View>
        <View style={{ marginVertical: 20, alignItems: 'center' }}><BabyCharacter /></View>
        <View style={s.splashBottom}>
          <TouchableOpacity style={s.splashButton} onPress={() => setScreen('main')}>
            <Text style={s.splashButtonText}>시작하기 →</Text>
          </TouchableOpacity>
          <Text style={s.splashDesc}>카메라 · 적외선 · 열화상으로{"\n"}아기 상태를 실시간 분석해요 💕</Text>
        </View>
      </SafeAreaView>
      <MotionBanner />
    </View>
  );

  if (screen === 'camera') return (
    <View style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#2C2C2C' }}>
        <View style={{ flex: 1 }}>
          <View style={s.cameraTopBar}>
            <TouchableOpacity onPress={() => setScreen('main')}><Text style={s.cameraBack}>← 홈으로</Text></TouchableOpacity>
            <Text style={s.cameraTitle}>📹 AI 모니터링</Text>
            <View style={s.liveBadge}><Text style={s.liveText}>● LIVE</Text></View>
          </View>

          {/* 실제 CCTV 스트리밍 */}
          <View style={{ flex: 1, margin: 20, marginBottom: 10, borderRadius: 24, overflow: 'hidden', backgroundColor: '#1A1A1A' }}>
            <WebView
              source={{
                uri: CAM_URL,
                headers: { Authorization: CAM_AUTH }
              }}
              style={{ flex: 1 }}
              allowsInlineMediaPlayback={true}
              mediaPlaybackRequiresUserAction={false}
              javaScriptEnabled={true}
              domStorageEnabled={true}
              onError={() => Alert.alert('연결 오류', 'CCTV에 연결할 수 없어요.\n같은 네트워크인지 확인해주세요.')}
            />
          </View>

          <View style={s.cameraSelectorContainer}>
            {[{ name: '일반', icon: '📷', color: '#81B29A' }, { name: '적외선', icon: '🔴', color: '#E07A5F' }, { name: '열화상', icon: '🟠', color: '#F2CC8F' }].map(cam => (
              <TouchableOpacity key={cam.name} style={[s.cameraSelectorItem, activeCam === cam.name && { backgroundColor: 'rgba(255,255,255,0.15)', borderColor: cam.color, borderWidth: 1.5 }]} onPress={() => setActiveCam(cam.name)}>
                <Text style={{ fontSize: 22, marginBottom: 4 }}>{cam.icon}</Text>
                <Text style={[s.cameraSelectorText, { color: cam.color }, activeCam === cam.name && { fontWeight: 'bold' }]}>{cam.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity style={s.motionTestBtn} onPress={triggerMotionAlert}>
            <Text style={s.motionTestBtnText}>🚨 움직임 감지 알림 테스트</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
      <MotionBanner />
    </View>
  );

  if (screen === 'settings') return (
    <View style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#FDF8F2' }}>
        <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
          <View style={s.settingsHeader}>
            <TouchableOpacity onPress={() => setScreen('main')}><Text style={s.backBtn}>←</Text></TouchableOpacity>
            <Text style={s.settingsTitle}>시스템 관리 설정</Text>
          </View>
          <View style={s.card}>
            <Text style={s.cardTitle}>👶 아기 정보 수정</Text>
            <Text style={s.fieldLabel}>아기 이름</Text>
            <TextInput style={s.fieldInput} value={editName} onChangeText={setEditName} placeholder="이름 입력" />
            <Text style={s.fieldLabel}>성별</Text>
            <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
              {['남아', '여아'].map(g => (
                <TouchableOpacity key={g} style={[s.genderMini, editGender === g && s.genderMiniActive]} onPress={() => setEditGender(g)}>
                  <Text style={[s.genderMiniText, editGender === g && { color: '#fff', fontWeight: 'bold' }]}>{g === '남아' ? '👦 남아' : '👧 여아'}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={s.fieldLabel}>생년월일</Text>
            <TextInput style={s.fieldInput} value={editBirthdate} onChangeText={setEditBirthdate} placeholder="예: 2026-01-01" />
            <TouchableOpacity style={s.saveBtn} onPress={handleSaveBabyInfo}>
              <Text style={s.saveBtnText}>변경사항 저장하기 ✔️</Text>
            </TouchableOpacity>
          </View>
          <View style={s.card}>
            <Text style={s.cardTitle}>👪 공동 육아 네트워크</Text>
            {[{ badge: '마스터', name: '엄마 (나)', color: '#FF8C69' }, { badge: '서브', name: '아빠 (지정)', color: '#81B29A' }].map(m => (
              <View key={m.name} style={s.familyRow}>
                <Text style={[s.familyBadge, { backgroundColor: m.color }]}>{m.badge}</Text>
                <Text style={s.familyName}>{m.name}</Text>
                <Text style={s.familyStatus}>연결됨 🟢</Text>
              </View>
            ))}
            <TouchableOpacity style={s.inviteBtn} onPress={() => Alert.alert('초대', 'QR 코드 팝업이 활성화되었습니다.')}>
              <Text style={s.inviteBtnText}>+ 새로운 공동 양육자 초대</Text>
            </TouchableOpacity>
          </View>
          <View style={s.card}>
            <Text style={s.cardTitle}>🔔 AI 알림 제어</Text>
            {[{ label: '배고픔 위험 수치 알림', icon: '🍼' }, { label: '영아산통 및 비정상 울음 알림', icon: '😢' }, { label: '움직임 감지 알림', icon: '🚨' }].map(item => (
              <View key={item.label} style={s.settingRow}>
                <Text style={{ fontSize: 18, marginRight: 12 }}>{item.icon}</Text>
                <Text style={s.settingLabel}>{item.label}</Text>
                <View style={s.toggleOnBadge}><Text style={s.toggleOnText}>ON</Text></View>
              </View>
            ))}
          </View>
          <View style={{ paddingHorizontal: 16, marginTop: 8 }}>
            <TouchableOpacity style={s.goSplashBtn} onPress={() => setScreen('splash')}>
              <Text style={s.goSplashText}>👋 인트로 화면으로 이동</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
      <MotionBanner />
    </View>
  );

  const navTabs = [
    { key: 'home',    icon: '🏠', label: '홈' },
    { key: 'status',  icon: '👶', label: '지금우리아이' },
    { key: 'bio',     icon: '📊', label: '바이오리듬' },
    { key: 'predict', icon: '🔮', label: '상태예측' },
    { key: 'connect', icon: '📡', label: '연결하기' },
  ];

  const HomeTab = () => (
    <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
      <View style={s.dashHeader}>
        <View>
          <Text style={s.dashGreeting}>안전하게 분석 중입니다 🛡️</Text>
          <Text style={s.dashName}>{name} {gender === '여아' ? '👧' : '👦'}</Text>
          <Text style={s.dashDate}>{birthdate} · {gender}</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TouchableOpacity style={s.dashIconBtn} onPress={() => setScreen('camera')}>
            <Text style={{ fontSize: 20 }}>📹</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.dashIconBtn} onPress={handleOpenSettings}>
            <Text style={{ fontSize: 20 }}>⚙️</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={s.tipContainer}>
        <Text style={s.tipText}>{tips[tipIndex]}</Text>
      </View>
      <View style={s.card}>
        <View style={s.controlRow}>
          <Text style={s.controlLabel}>🎠 모빌 회전</Text>
          <TouchableOpacity style={[s.togglePill, isMobileOn && s.togglePillOn]} onPress={() => setIsMobileOn(!isMobileOn)}>
            <View style={[s.toggleCircle, isMobileOn && s.toggleCircleOn]} />
            <Text style={[s.togglePillText, isMobileOn && { color: '#fff' }]}>{isMobileOn ? 'ON' : 'OFF'}</Text>
          </TouchableOpacity>
        </View>
        <View style={s.divider} />
        <Text style={s.controlLabel}>🎶 자장가 / 소리 재생</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 10 }}>
          {songs.map((song, idx) => (
            <TouchableOpacity key={idx} style={[s.songChip, currentSong === idx && s.songChipActive]} onPress={() => { setCurrentSong(idx); setIsPlaying(true); }}>
              <Text style={{ fontSize: 14 }}>{song.icon}</Text>
              <Text style={[s.songChipText, currentSong === idx && { color: '#fff' }]}>{song.title}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <View style={s.playerRow}>
          <View style={{ flex: 1 }}>
            <Text style={s.playerSongTitle}>{songs[currentSong].icon} {songs[currentSong].title}</Text>
            <Text style={s.playerStatus}>{isPlaying ? '재생 중...' : '일시정지'}</Text>
          </View>
          <TouchableOpacity style={[s.playButton, isPlaying && s.playButtonActive]} onPress={() => setIsPlaying(!isPlaying)}>
            <Text style={s.playButtonIcon}>{isPlaying ? '⏸' : '▶'}</Text>
          </TouchableOpacity>
        </View>
        <View style={s.progressBarBg}>
          <View style={[s.progressBarFill, { width: isPlaying ? '45%' : '0%' }]} />
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 }}>
          <Text style={s.progressTime}>{isPlaying ? '1:23' : '0:00'}</Text>
          <Text style={s.progressTime}>3:12</Text>
        </View>
      </View>
      <View style={s.card}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <Text style={s.cardTitle}>📡 움직임 감지 기록</Text>
          <TouchableOpacity onPress={() => setMotionAlerts([])}><Text style={{ fontSize: 11, color: '#C4956A' }}>전체 삭제</Text></TouchableOpacity>
        </View>
        {motionAlerts.length === 0
          ? <Text style={{ fontSize: 13, color: '#C4956A', textAlign: 'center', paddingVertical: 12 }}>감지된 움직임이 없습니다 🌙</Text>
          : motionAlerts.slice(0, 5).map(a => (
            <View key={a.id} style={s.motionAlertRow}>
              <Text style={{ fontSize: 16 }}>🚨</Text>
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={s.motionAlertText}>움직임 감지됨</Text>
                <Text style={s.motionAlertTime}>{a.time}</Text>
              </View>
            </View>
          ))
        }
      </View>
    </ScrollView>
  );

  const StatusTab = () => {
    const cryStates = [
      { emoji: '😭', label: '배고픔', percent: 72, color: '#E07A5F', desc: '흡착성 울음 · 주파수 급상승 후 유지 · 마지막 수유 3시간 10분 경과' },
      { emoji: '😩', label: '피곤함', percent: 45, color: '#F2CC8F', desc: '낮고 규칙적인 리듬 · 졸음 패턴 감지' },
      { emoji: '😣', label: '불편함', percent: 30, color: '#81B29A', desc: '간헐적 울음 · 기저귀 또는 자세 불편 가능성' },
      { emoji: '😖', label: '영아산통', percent: 15, color: '#81B29A', desc: '고음 지속형 패턴 · 현재 위험도 낮음' },
    ];
    const faceStates = [
      { emoji: '😴', label: '졸림', confidence: 88, desc: '눈 깜박임 감소 · 표정 이완 감지' },
      { emoji: '😊', label: '편안함', confidence: 75, desc: '입꼬리 이완 · 눈 반짝임 정상' },
      { emoji: '😟', label: '불쾌감', confidence: 20, desc: '미간 수축 없음 · 정상 표정 범위 내' },
    ];
    return (
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={s.pageHeader}>
          <Text style={s.pageHeaderTitle}>지금 우리 아이는</Text>
          <Text style={s.pageHeaderSub}>울음소리와 표정으로 현재 상태를 분석해요</Text>
        </View>
        <View style={s.sectionLabel}>
          <View style={s.sectionBadge}><Text style={s.sectionBadgeText}>섹션 1</Text></View>
          <Text style={s.sectionTitle}>🎙️ 울음소리로 본 현재 상태</Text>
        </View>
        <View style={s.card}>
          <View style={{ backgroundColor: '#FFF5F0', borderRadius: 12, padding: 12, borderLeftWidth: 4, borderLeftColor: '#E07A5F', marginBottom: 16 }}>
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#5C3D2E' }}>🚨 AI 판독 결과: "배가 고파요"</Text>
            <Text style={{ fontSize: 11, color: '#A08060', marginTop: 4, lineHeight: 18 }}>흡착성 울음 패턴 감지 · 수유 권장 타이밍</Text>
          </View>
          {cryStates.map(item => (
            <View key={item.label} style={s.barRow}>
              <Text style={{ fontSize: 16, marginRight: 6 }}>{item.emoji}</Text>
              <Text style={s.barLabel}>{item.label}</Text>
              <View style={s.barBg}>
                <View style={[s.barFill, { width: `${item.percent}%`, backgroundColor: item.color }]} />
              </View>
              <Text style={s.barPct}>{item.percent}%</Text>
            </View>
          ))}
        </View>
        <View style={s.sectionLabel}>
          <View style={[s.sectionBadge, { backgroundColor: '#81B29A' }]}><Text style={s.sectionBadgeText}>섹션 2</Text></View>
          <Text style={s.sectionTitle}>😊 표정으로 본 현재 상태</Text>
        </View>
        <View style={s.card}>
          <View style={{ backgroundColor: '#F0FAF5', borderRadius: 12, padding: 12, borderLeftWidth: 4, borderLeftColor: '#81B29A', marginBottom: 16 }}>
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: '#3A6B57' }}>✅ AI 판독 결과: "졸려요"</Text>
            <Text style={{ fontSize: 11, color: '#5A8A70', marginTop: 4, lineHeight: 18 }}>눈 깜박임 감소 · 표정 이완 · 수면 유도 권장</Text>
          </View>
          {faceStates.map(item => (
            <View key={item.label} style={{ marginBottom: 14 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
                <Text style={{ fontSize: 22, marginRight: 10 }}>{item.emoji}</Text>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: 13, fontWeight: '700', color: '#5C3D2E' }}>{item.label}</Text>
                    <Text style={{ fontSize: 12, color: '#81B29A', fontWeight: '700' }}>{item.confidence}%</Text>
                  </View>
                  <View style={s.barBg}>
                    <View style={[s.barFill, { width: `${item.confidence}%`, backgroundColor: '#81B29A' }]} />
                  </View>
                </View>
              </View>
              <Text style={{ fontSize: 11, color: '#A08060', lineHeight: 16, paddingLeft: 32 }}>{item.desc}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    );
  };

  const BioTab = () => {
    const latest = bioHistory[0];
    return (
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={s.pageHeader}>
          <Text style={s.pageHeaderTitle}>바이오리듬 기록</Text>
          <Text style={s.pageHeaderSub}>취침 · 기상 · 식사 · 배변 · 체중을 기록해요</Text>
        </View>
        {bioEditing ? (
          <View style={s.card}>
            <Text style={s.cardTitle}>✏️ 오늘 기록 입력</Text>
            <View style={s.bioInputRow}>
              <View style={s.bioInputHalf}>
                <Text style={s.fieldLabel}>🌙 취침 시간</Text>
                <TextInput style={s.fieldInput} value={bioLog.bedtime} onChangeText={v => setBioLog(p=>({...p, bedtime: v}))} placeholder="예: 21:30" />
              </View>
              <View style={s.bioInputHalf}>
                <Text style={s.fieldLabel}>☀️ 기상 시간</Text>
                <TextInput style={s.fieldInput} value={bioLog.wakeTime} onChangeText={v => setBioLog(p=>({...p, wakeTime: v}))} placeholder="예: 06:00" />
              </View>
            </View>
            <Text style={s.fieldLabel}>🍼 식사 시간 (쉼표로 구분)</Text>
            <TextInput style={s.fieldInput} value={bioLog.meals.join(',')} onChangeText={v => setBioLog(p=>({...p, meals: v.split(',')}))} placeholder="예: 06:30, 10:00, 14:00" />
            <View style={s.bioInputRow}>
              <View style={s.bioInputHalf}>
                <Text style={s.fieldLabel}>💧 소변 횟수</Text>
                <TextInput style={s.fieldInput} value={bioLog.peeCount} onChangeText={v => setBioLog(p=>({...p, peeCount: v}))} placeholder="예: 8" keyboardType="numeric" />
              </View>
              <View style={s.bioInputHalf}>
                <Text style={s.fieldLabel}>💩 대변 횟수</Text>
                <TextInput style={s.fieldInput} value={bioLog.poopCount} onChangeText={v => setBioLog(p=>({...p, poopCount: v}))} placeholder="예: 2" keyboardType="numeric" />
              </View>
            </View>
            <View style={s.bioInputRow}>
              <View style={s.bioInputHalf}>
                <Text style={s.fieldLabel}>⚖️ 체중</Text>
                <TextInput style={s.fieldInput} value={bioLog.weight} onChangeText={v => setBioLog(p=>({...p, weight: v}))} placeholder="예: 4.2kg" />
              </View>
              <View style={s.bioInputHalf}>
                <Text style={s.fieldLabel}>🌡️ 체온</Text>
                <TextInput style={s.fieldInput} value={bioLog.temp} onChangeText={v => setBioLog(p=>({...p, temp: v}))} placeholder="예: 36.8°C" />
              </View>
            </View>
            <Text style={s.fieldLabel}>📝 메모</Text>
            <TextInput style={[s.fieldInput, { minHeight: 60 }]} value={bioLog.memo} onChangeText={v => setBioLog(p=>({...p, memo: v}))} placeholder="특이사항을 입력하세요" multiline />
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 8 }}>
              <TouchableOpacity style={[s.saveBtn, { flex: 1 }]} onPress={saveBioLog}>
                <Text style={s.saveBtnText}>저장하기 ✔️</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[s.saveBtn, { backgroundColor: '#ccc', paddingHorizontal: 20 }]} onPress={() => setBioEditing(false)}>
                <Text style={s.saveBtnText}>취소</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <>
            {latest && (
              <View style={s.card}>
                <Text style={s.cardTitle}>📅 최근 기록 — {latest.date}</Text>
                <View style={s.bioSummaryGrid}>
                  {[
                    { icon: '🌙', label: '취침', value: latest.bedtime },
                    { icon: '☀️', label: '기상', value: latest.wakeTime },
                    { icon: '🍼', label: '식사', value: `${latest.meals?.length || 0}회` },
                    { icon: '💧', label: '소변', value: `${latest.peeCount}회` },
                    { icon: '💩', label: '대변', value: `${latest.poopCount}회` },
                    { icon: '⚖️', label: '체중', value: latest.weight },
                    { icon: '🌡️', label: '체온', value: latest.temp },
                  ].map(item => (
                    <View key={item.label} style={s.bioSummaryCard}>
                      <Text style={{ fontSize: 24, marginBottom: 4 }}>{item.icon}</Text>
                      <Text style={s.bioSummaryValue}>{item.value || '-'}</Text>
                      <Text style={s.bioSummaryLabel}>{item.label}</Text>
                    </View>
                  ))}
                </View>
                {latest.memo ? <Text style={{ fontSize: 12, color: '#A08060', marginTop: 8, fontStyle: 'italic' }}>📝 {latest.memo}</Text> : null}
              </View>
            )}
            <TouchableOpacity style={s.addRecordBtn} onPress={() => { setBioLog({ ...emptyLog }); setBioEditing(true); }}>
              <Text style={s.addRecordBtnText}>+ 오늘 바이오리듬 기록하기</Text>
            </TouchableOpacity>
            <View style={s.card}>
              <Text style={s.cardTitle}>📈 최근 기록 목록</Text>
              <View style={{ flexDirection: 'row', paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: '#F0DDD0', marginBottom: 4 }}>
                {['날짜','취침','기상','식사','소변','대변','체중'].map(h => (
                  <Text key={h} style={[s.historyHeaderText, h === '날짜' && { flex: 1.2 }]}>{h}</Text>
                ))}
              </View>
              {bioHistory.map((row, idx) => (
                <View key={idx} style={[{ flexDirection: 'row', paddingVertical: 9, borderRadius: 6 }, idx % 2 === 0 && { backgroundColor: '#FFF8F0' }]}>
                  <Text style={[s.historyCell, { flex: 1.2, fontWeight: '700' }]}>{row.date}</Text>
                  <Text style={s.historyCell}>{row.bedtime || '-'}</Text>
                  <Text style={s.historyCell}>{row.wakeTime || '-'}</Text>
                  <Text style={s.historyCell}>{row.meals?.length || 0}회</Text>
                  <Text style={s.historyCell}>{row.peeCount || '-'}</Text>
                  <Text style={s.historyCell}>{row.poopCount || '-'}</Text>
                  <Text style={s.historyCell}>{row.weight || '-'}</Text>
                </View>
              ))}
            </View>
          </>
        )}
      </ScrollView>
    );
  };

  const PredictTab = () => {
    const latest = bioHistory[0];
    const predictions = [
      { time: '약 30분 후', icon: '🍼', event: '수유 타이밍', confidence: 91, color: '#E07A5F',
        desc: `마지막 수유 기준 평균 수유 간격(${latest?.meals?.length ? Math.round(24/latest.meals.length*10)/10 : '3'}시간) 도달 예정` },
      { time: '약 1시간 후', icon: '😴', event: '낮잠 진입', confidence: 78, color: '#F2CC8F',
        desc: `기상 후 ${latest?.wakeTime ? '활동 지속 시간 초과' : '패턴 분석 중'}. 졸음 신호 예상` },
      { time: '약 2시간 후', icon: '💩', event: '배변 가능', confidence: 62, color: '#81B29A',
        desc: `평균 배변 주기 기준 ${latest?.poopCount || '2'}회 기록 — 다음 배변 예상 시간대` },
      { time: '오늘 저녁', icon: '🌙', event: '취침 준비', confidence: 85, color: '#9B8EC4',
        desc: `평균 취침 시간 ${latest?.bedtime || '21:30'} 기준 — 수면 유도 루틴 시작 권장` },
    ];
    return (
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={s.pageHeader}>
          <Text style={s.pageHeaderTitle}>아이 상태 예측</Text>
          <Text style={s.pageHeaderSub}>바이오리듬 데이터 기반 AI 예측 리포트</Text>
        </View>
        <View style={s.card}>
          <Text style={s.cardTitle}>🤖 AI 분석 기반 예측</Text>
          <Text style={{ fontSize: 11, color: '#A08060', marginBottom: 16, lineHeight: 18 }}>
            최근 {bioHistory.length}일치 바이오리듬 데이터를 분석했습니다.
          </Text>
          {predictions.map((p, idx) => (
            <View key={idx} style={[s.predictCard, { borderLeftColor: p.color }]}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
                <Text style={{ fontSize: 24, marginRight: 10 }}>{p.icon}</Text>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={s.predictEvent}>{p.event}</Text>
                    <View style={[s.confidenceBadge, { backgroundColor: p.color }]}>
                      <Text style={s.confidenceText}>{p.confidence}%</Text>
                    </View>
                  </View>
                  <Text style={[s.predictTime, { color: p.color }]}>{p.time}</Text>
                </View>
              </View>
              <Text style={s.predictDesc}>{p.desc}</Text>
              <View style={s.barBg}>
                <View style={[s.barFill, { width: `${p.confidence}%`, backgroundColor: p.color }]} />
              </View>
            </View>
          ))}
        </View>
        <View style={s.card}>
          <Text style={s.cardTitle}>📋 오늘의 케어 권장 루틴</Text>
          {[
            { time: '지금', action: '수유 준비하기', icon: '🍼' },
            { time: '30분 후', action: '트림 시키기 (10분 이상)', icon: '🤱' },
            { time: '1시간 후', action: '낮잠 유도 (자장가 ON)', icon: '😴' },
            { time: '오후', action: '목욕 및 마사지', icon: '🛁' },
            { time: '저녁', action: '취침 루틴 시작', icon: '🌙' },
          ].map((r, idx) => (
            <View key={idx} style={s.routineRow}>
              <Text style={{ fontSize: 18, marginRight: 10 }}>{r.icon}</Text>
              <Text style={s.routineTime}>{r.time}</Text>
              <Text style={s.routineAction}>{r.action}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    );
  };

  const ConnectTab = () => {
    const addLog = (type, msg) => {
      const now = new Date();
      const t = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
      setConnectionLog(prev => [{ time: t, type, msg }, ...prev].slice(0, 30));
    };
    const handleConnect = () => {
      if (rpiConnected) {
        setRpiConnected(false); setMicOn(false); setSpeakerOn(false); setTalkMode(false);
        addLog('warn', '라즈베리파이 연결이 해제되었습니다.');
      } else {
        setRpiConnected(true);
        addLog('success', '라즈베리파이 연결 성공! 신호 수신 중...');
      }
    };
    const handleMic = () => {
      if (!rpiConnected) { Alert.alert('연결 필요', '먼저 라즈베리파이에 연결해주세요.'); return; }
      const next = !micOn; setMicOn(next);
      addLog(next ? 'success' : 'warn', `🎙️ 마이크 ${next ? 'ON' : 'OFF'}`);
    };
    const handleSpeaker = () => {
      if (!rpiConnected) { Alert.alert('연결 필요', '먼저 라즈베리파이에 연결해주세요.'); return; }
      const next = !speakerOn; setSpeakerOn(next);
      addLog(next ? 'success' : 'warn', `🔊 스피커 ${next ? 'ON' : 'OFF'}`);
    };
    const handleTalk = () => {
      if (!rpiConnected) { Alert.alert('연결 필요', '먼저 라즈베리파이에 연결해주세요.'); return; }
      if (!micOn || !speakerOn) { Alert.alert('설정 필요', '마이크와 스피커를 모두 켜주세요.'); return; }
      const next = !talkMode; setTalkMode(next);
      addLog(next ? 'success' : 'info', next ? '💬 양방향 소통 시작!' : '💬 양방향 소통 종료');
    };
    const logColor = (type) => type === 'success' ? '#81B29A' : type === 'warn' ? '#E07A5F' : '#C4956A';
    return (
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={s.pageHeader}>
          <Text style={s.pageHeaderTitle}>연결하기 📡</Text>
          <Text style={s.pageHeaderSub}>라즈베리파이로 아이와 양방향 소통해요</Text>
        </View>
        <View style={s.card}>
          <Text style={s.cardTitle}>🔌 라즈베리파이 연결 상태</Text>
          <View style={[s.rpiStatusBox, { borderColor: rpiConnected ? '#81B29A' : '#F0DDD0', backgroundColor: rpiConnected ? '#F0FAF5' : '#FFF8F2' }]}>
            <View style={[s.rpiStatusDot, { backgroundColor: rpiConnected ? '#81B29A' : '#ccc' }]} />
            <View style={{ flex: 1 }}>
              <Text style={[s.rpiStatusTitle, { color: rpiConnected ? '#3A6B57' : '#B08060' }]}>{rpiConnected ? '연결됨 ✅' : '연결 안됨'}</Text>
              <Text style={s.rpiStatusSub}>{rpiConnected ? 'Raspberry Pi · 신호 정상 수신 중' : 'Wi-Fi 동일 네트워크 확인 후 연결하세요'}</Text>
            </View>
            <TouchableOpacity style={[s.rpiConnectBtn, rpiConnected && { backgroundColor: '#E07A5F' }]} onPress={handleConnect}>
              <Text style={s.rpiConnectBtnText}>{rpiConnected ? '연결 해제' : '연결하기'}</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={s.card}>
          <Text style={s.cardTitle}>🎛️ 마이크 / 스피커 제어</Text>
          <View style={[s.deviceRow, micOn && { backgroundColor: '#FFF5F2' }]}>
            <View style={s.deviceIconWrap}><Text style={{ fontSize: 24 }}>🎙️</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={s.deviceLabel}>아이 방 마이크</Text>
              <Text style={s.deviceSub}>{micOn ? '소리 수신 중...' : '꺼짐'}</Text>
            </View>
            <TouchableOpacity style={[s.deviceToggle, micOn && s.deviceToggleOn]} onPress={handleMic}>
              <View style={[s.deviceToggleCircle, micOn && s.deviceToggleCircleOn]} />
            </TouchableOpacity>
          </View>
          <View style={[s.deviceRow, speakerOn && { backgroundColor: '#F2FAF5' }]}>
            <View style={s.deviceIconWrap}><Text style={{ fontSize: 24 }}>🔊</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={s.deviceLabel}>아이 방 스피커</Text>
              <Text style={s.deviceSub}>{speakerOn ? '음성 전송 가능' : '꺼짐'}</Text>
            </View>
            <TouchableOpacity style={[s.deviceToggle, speakerOn && s.deviceToggleOn]} onPress={handleSpeaker}>
              <View style={[s.deviceToggleCircle, speakerOn && s.deviceToggleCircleOn]} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={s.card}>
          <Text style={s.cardTitle}>💬 양방향 소통 모드</Text>
          <View style={{ flexDirection: 'row', gap: 10, marginBottom: 16 }}>
            <View style={[s.statusChip, micOn && { backgroundColor: '#FF8C69', borderColor: '#FF8C69' }]}>
              <Text style={[s.statusChipText, micOn && { color: '#fff' }]}>🎙️ MIC {micOn ? 'ON' : 'OFF'}</Text>
            </View>
            <View style={[s.statusChip, speakerOn && { backgroundColor: '#81B29A', borderColor: '#81B29A' }]}>
              <Text style={[s.statusChipText, speakerOn && { color: '#fff' }]}>🔊 SPK {speakerOn ? 'ON' : 'OFF'}</Text>
            </View>
            <View style={[s.statusChip, rpiConnected && { backgroundColor: '#9B8EC4', borderColor: '#9B8EC4' }]}>
              <Text style={[s.statusChipText, rpiConnected && { color: '#fff' }]}>📡 {rpiConnected ? '연결됨' : '미연결'}</Text>
            </View>
          </View>
          <TouchableOpacity
            style={[s.talkBtn, talkMode && s.talkBtnActive, (!rpiConnected || !micOn || !speakerOn) && s.talkBtnDisabled]}
            onPress={handleTalk}>
            <Text style={{ fontSize: 28, marginBottom: 6 }}>{talkMode ? '📴' : '📞'}</Text>
            <Text style={[s.talkBtnText, talkMode && { color: '#fff' }]}>{talkMode ? '소통 중... 탭하여 종료' : '양방향 소통 시작'}</Text>
          </TouchableOpacity>
        </View>
        <View style={s.card}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <Text style={s.cardTitle}>🗂️ 연결 로그</Text>
            <TouchableOpacity onPress={() => setConnectionLog([])}><Text style={{ fontSize: 11, color: '#C4956A' }}>초기화</Text></TouchableOpacity>
          </View>
          {connectionLog.length === 0
            ? <Text style={{ fontSize: 12, color: '#C4956A', textAlign: 'center', paddingVertical: 12 }}>로그가 없습니다.</Text>
            : connectionLog.map((log, idx) => (
              <View key={idx} style={s.logRow}>
                <Text style={s.logTime}>{log.time}</Text>
                <View style={[s.logDot, { backgroundColor: logColor(log.type) }]} />
                <Text style={[s.logMsg, { color: logColor(log.type) }]}>{log.msg}</Text>
              </View>
            ))
          }
        </View>
      </ScrollView>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#FDF8F2' }}>
        <View style={{ flex: 1 }}>
          {activeTab === 'home'    && <HomeTab />}
          {activeTab === 'status'  && <StatusTab />}
          {activeTab === 'bio'     && <BioTab />}
          {activeTab === 'predict' && <PredictTab />}
          {activeTab === 'connect' && <ConnectTab />}
          <View style={s.bottomNav}>
            {navTabs.map(tab => (
              <TouchableOpacity key={tab.key} style={s.navItem} onPress={() => setActiveTab(tab.key)}>
                <Text style={s.navIcon}>{tab.icon}</Text>
                <Text style={[s.navText, activeTab === tab.key && s.navTextActive]}>{tab.label}</Text>
                {activeTab === tab.key && <View style={s.navDot} />}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </SafeAreaView>
      <MotionBanner />
    </View>
  );
}

const s = StyleSheet.create({
  splashContainer: { flex: 1, backgroundColor: '#FFF5EE', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 50 },
  splashTop: { alignItems: 'center', paddingTop: 10 },
  splashSub: { fontSize: 13, color: '#D4A574', letterSpacing: 2, marginBottom: 10 },
  splashTitle: { fontSize: 36, fontWeight: 'bold', color: '#C67B5C', textAlign: 'center', lineHeight: 46 },
  splashBottom: { alignItems: 'center', gap: 16 },
  splashButton: { backgroundColor: '#FF8C69', paddingHorizontal: 44, paddingVertical: 16, borderRadius: 30, shadowColor: '#FF8C69', shadowOpacity: 0.4, shadowRadius: 10, elevation: 6 },
  splashButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  splashDesc: { fontSize: 13, color: '#C4956A', textAlign: 'center', lineHeight: 22 },
  cameraTopBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16 },
  cameraBack: { fontSize: 14, color: '#FF8C69', fontWeight: 'bold' },
  cameraTitle: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
  liveBadge: { backgroundColor: '#E07A5F', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  liveText: { fontSize: 12, color: '#fff', fontWeight: 'bold' },
  cameraSelectorContainer: { flexDirection: 'row', gap: 12, paddingHorizontal: 20, marginBottom: 16 },
  cameraSelectorItem: { flex: 1, backgroundColor: '#222', borderRadius: 16, paddingVertical: 14, alignItems: 'center', borderColor: '#444', borderWidth: 1 },
  cameraSelectorText: { fontSize: 13, color: '#fff', marginTop: 2 },
  motionTestBtn: { marginHorizontal: 20, marginBottom: 20, backgroundColor: '#E07A5F', borderRadius: 14, padding: 14, alignItems: 'center' },
  motionTestBtnText: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  settingsHeader: { flexDirection: 'row', alignItems: 'center', padding: 20, paddingTop: 10, gap: 12 },
  backBtn: { fontSize: 24, color: '#E07A5F', fontWeight: 'bold' },
  settingsTitle: { fontSize: 18, fontWeight: 'bold', color: '#5C3D2E' },
  settingRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#FFF0E8' },
  settingLabel: { flex: 1, fontSize: 14, color: '#5C3D2E' },
  toggleOnBadge: { backgroundColor: '#FF8C69', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 4 },
  toggleOnText: { color: '#fff', fontSize: 11, fontWeight: 'bold' },
  familyRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F5EDE6' },
  familyBadge: { color: '#fff', fontSize: 10, fontWeight: 'bold', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, overflow: 'hidden', marginRight: 8 },
  familyName: { flex: 1, fontSize: 14, color: '#5C3D2E', fontWeight: '500' },
  familyStatus: { fontSize: 12, color: '#81B29A', fontWeight: '600' },
  inviteBtn: { borderStyle: 'dashed', borderWidth: 1, borderColor: '#B08060', borderRadius: 10, padding: 12, alignItems: 'center', marginTop: 12 },
  inviteBtnText: { color: '#B08060', fontSize: 12, fontWeight: 'bold' },
  genderMini: { flex: 1, padding: 12, borderRadius: 10, backgroundColor: '#fff', borderWidth: 1.5, borderColor: '#F0DDD0', alignItems: 'center' },
  genderMiniActive: { borderColor: '#FF8C69', backgroundColor: '#FF8C69' },
  genderMiniText: { fontSize: 13, color: '#B08060' },
  goSplashBtn: { backgroundColor: '#FFFDFB', borderWidth: 1.5, borderColor: '#FF8C69', borderRadius: 14, padding: 14, alignItems: 'center' },
  goSplashText: { color: '#FF8C69', fontSize: 13, fontWeight: 'bold' },
  card: { backgroundColor: '#fff', borderRadius: 18, padding: 18, marginHorizontal: 16, marginBottom: 16, shadowColor: '#C4956A', shadowOpacity: 0.1, shadowRadius: 8, elevation: 2 },
  cardTitle: { fontSize: 15, fontWeight: 'bold', color: '#5C3D2E', marginBottom: 14 },
  fieldLabel: { fontSize: 12, color: '#B08060', fontWeight: 'bold', marginBottom: 6 },
  fieldInput: { backgroundColor: '#FFFDFB', borderWidth: 1.5, borderColor: '#F0DDD0', borderRadius: 10, padding: 10, fontSize: 14, color: '#333', marginBottom: 12 },
  saveBtn: { backgroundColor: '#FF8C69', borderRadius: 12, padding: 14, alignItems: 'center' },
  saveBtnText: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  divider: { height: 1, backgroundColor: '#F0DDD0', marginVertical: 12 },
  dashHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', padding: 20, paddingBottom: 28, backgroundColor: '#FF8C69', borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  dashGreeting: { fontSize: 13, color: 'rgba(255,255,255,0.85)', marginBottom: 4 },
  dashName: { fontSize: 26, fontWeight: 'bold', color: '#fff' },
  dashDate: { fontSize: 13, color: 'rgba(255,255,255,0.75)', marginTop: 2 },
  dashIconBtn: { backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 12, padding: 10 },
  tipContainer: { backgroundColor: '#FFF5F0', marginHorizontal: 16, marginTop: -14, borderRadius: 12, padding: 14, borderWidth: 1, borderColor: '#FFE4D6', shadowColor: '#FF8C69', shadowOpacity: 0.08, shadowRadius: 6, elevation: 2, marginBottom: 12 },
  tipText: { fontSize: 12, color: '#C67B5C', fontWeight: '600', lineHeight: 18 },
  controlRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  controlLabel: { fontSize: 14, fontWeight: '700', color: '#5C3D2E' },
  togglePill: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F0DDD0', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 7, gap: 6, width: 80, justifyContent: 'center' },
  togglePillOn: { backgroundColor: '#81B29A' },
  togglePillText: { fontSize: 12, fontWeight: 'bold', color: '#B08060' },
  toggleCircle: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#B08060' },
  toggleCircleOn: { backgroundColor: '#fff' },
  songChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF5F0', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8, marginRight: 8, gap: 6, borderWidth: 1.5, borderColor: '#F0DDD0' },
  songChipActive: { backgroundColor: '#FF8C69', borderColor: '#FF8C69' },
  songChipText: { fontSize: 12, color: '#C4956A', fontWeight: '600' },
  playerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 },
  playerSongTitle: { fontSize: 14, fontWeight: 'bold', color: '#5C3D2E' },
  playerStatus: { fontSize: 11, color: '#FF8C69', marginTop: 2, fontWeight: '600' },
  playButton: { width: 46, height: 46, borderRadius: 23, backgroundColor: '#F0DDD0', alignItems: 'center', justifyContent: 'center' },
  playButtonActive: { backgroundColor: '#FF8C69' },
  playButtonIcon: { fontSize: 18 },
  progressBarBg: { height: 6, backgroundColor: '#F0DDD0', borderRadius: 3, marginTop: 12, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: '#FF8C69', borderRadius: 3 },
  progressTime: { fontSize: 10, color: '#C4956A' },
  motionBanner: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 9999, elevation: 20, backgroundColor: '#2C2C2C', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, paddingTop: 48 },
  motionBannerIcon: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#E07A5F', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  motionBannerTitle: { fontSize: 14, fontWeight: 'bold', color: '#fff', marginBottom: 2 },
  motionBannerDesc: { fontSize: 12, color: 'rgba(255,255,255,0.8)' },
  motionAlertRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#FFF0E8' },
  motionAlertText: { fontSize: 13, fontWeight: '600', color: '#5C3D2E' },
  motionAlertTime: { fontSize: 11, color: '#C4956A', marginTop: 2 },
  pageHeader: { backgroundColor: '#FF8C69', padding: 20, paddingBottom: 24, borderBottomLeftRadius: 32, borderBottomRightRadius: 32, marginBottom: 16 },
  pageHeaderTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 4 },
  pageHeaderSub: { fontSize: 13, color: 'rgba(255,255,255,0.85)' },
  sectionLabel: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginBottom: 8, gap: 8 },
  sectionBadge: { backgroundColor: '#E07A5F', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  sectionBadgeText: { fontSize: 11, color: '#fff', fontWeight: 'bold' },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#5C3D2E' },
  barRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  barLabel: { width: 52, fontSize: 13, color: '#7A5C4A' },
  barBg: { flex: 1, height: 10, backgroundColor: '#F5EDE6', borderRadius: 5, overflow: 'hidden', marginHorizontal: 8 },
  barFill: { height: '100%', borderRadius: 5 },
  barPct: { width: 36, fontSize: 12, color: '#B08060', textAlign: 'right', fontWeight: '600' },
  bioInputRow: { flexDirection: 'row', gap: 12 },
  bioInputHalf: { flex: 1 },
  bioSummaryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 4 },
  bioSummaryCard: { width: (width - 32 - 16 - 30) / 4, backgroundColor: '#FFF8F2', borderRadius: 12, padding: 10, alignItems: 'center', minWidth: 70 },
  bioSummaryValue: { fontSize: 13, fontWeight: 'bold', color: '#5C3D2E', marginBottom: 2 },
  bioSummaryLabel: { fontSize: 10, color: '#B08060' },
  addRecordBtn: { borderStyle: 'dashed', borderWidth: 1.5, borderColor: '#FF8C69', backgroundColor: '#FFF5F2', borderRadius: 14, padding: 14, marginHorizontal: 16, alignItems: 'center', marginBottom: 16 },
  addRecordBtnText: { color: '#FF8C69', fontSize: 14, fontWeight: 'bold' },
  historyHeaderText: { flex: 1, fontSize: 10, fontWeight: '700', color: '#B08060', textAlign: 'center' },
  historyCell: { flex: 1, fontSize: 10, color: '#7A5C4A', textAlign: 'center' },
  predictCard: { backgroundColor: '#FFFAF7', borderRadius: 14, padding: 14, marginBottom: 12, borderLeftWidth: 4 },
  predictEvent: { fontSize: 14, fontWeight: 'bold', color: '#5C3D2E' },
  predictTime: { fontSize: 12, fontWeight: '600', marginTop: 2 },
  predictDesc: { fontSize: 11, color: '#A08060', lineHeight: 17, marginBottom: 8 },
  confidenceBadge: { borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3 },
  confidenceText: { fontSize: 11, color: '#fff', fontWeight: 'bold' },
  routineRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#FFF0E8' },
  routineTime: { width: 60, fontSize: 12, color: '#C4956A', fontWeight: '700' },
  routineAction: { flex: 1, fontSize: 13, color: '#5C3D2E' },
  bottomNav: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#F0DDD0', paddingVertical: 8, paddingBottom: 16 },
  navItem: { flex: 1, alignItems: 'center', gap: 2, paddingTop: 4 },
  navIcon: { fontSize: 22 },
  navText: { fontSize: 10, color: '#C4956A', fontWeight: '600' },
  navTextActive: { color: '#E07A5F', fontWeight: 'bold' },
  navDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#E07A5F', marginTop: 2 },
  rpiStatusBox: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderRadius: 14, padding: 14, gap: 12 },
  rpiStatusDot: { width: 12, height: 12, borderRadius: 6 },
  rpiStatusTitle: { fontSize: 14, fontWeight: 'bold', marginBottom: 2 },
  rpiStatusSub: { fontSize: 11, color: '#A08060' },
  rpiConnectBtn: { backgroundColor: '#FF8C69', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8 },
  rpiConnectBtnText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  deviceRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 10, borderRadius: 12, marginBottom: 8, backgroundColor: '#FAFAFA', borderWidth: 1, borderColor: '#F0DDD0', gap: 12 },
  deviceIconWrap: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#FFF5F0', alignItems: 'center', justifyContent: 'center' },
  deviceLabel: { fontSize: 14, fontWeight: '700', color: '#5C3D2E', marginBottom: 2 },
  deviceSub: { fontSize: 11, color: '#A08060' },
  deviceToggle: { width: 52, height: 28, borderRadius: 14, backgroundColor: '#E0D8D0', justifyContent: 'center', paddingHorizontal: 3 },
  deviceToggleOn: { backgroundColor: '#FF8C69' },
  deviceToggleCircle: { width: 22, height: 22, borderRadius: 11, backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 3, elevation: 2 },
  deviceToggleCircleOn: { alignSelf: 'flex-end' },
  statusChip: { flex: 1, borderWidth: 1.5, borderColor: '#F0DDD0', borderRadius: 10, paddingVertical: 7, alignItems: 'center' },
  statusChipText: { fontSize: 11, color: '#B08060', fontWeight: '700' },
  talkBtn: { borderWidth: 2, borderColor: '#FF8C69', borderRadius: 20, paddingVertical: 24, alignItems: 'center', backgroundColor: '#FFF5F2' },
  talkBtnActive: { backgroundColor: '#FF8C69', borderColor: '#FF8C69' },
  talkBtnDisabled: { opacity: 0.45 },
  talkBtnText: { fontSize: 16, fontWeight: 'bold', color: '#FF8C69' },
  logRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#FFF0E8', gap: 8 },
  logTime: { fontSize: 11, color: '#C4956A', width: 38, fontWeight: '700' },
  logDot: { width: 7, height: 7, borderRadius: 3.5 },
  logMsg: { flex: 1, fontSize: 12, lineHeight: 17 },
});