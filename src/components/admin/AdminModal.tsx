import React, { useState, useMemo } from 'react';
import { useStudio } from '../../context/StudioContext';
import { Project } from '../../types';
import { ProjectFormModal } from './ProjectFormModal';
import { MenuContentEditor } from './MenuContentEditor';
import { LayerPanel } from './LayerPanel';
import { HeroImageEditor } from './HeroImageEditor';
import { HomePage } from '../../pages/HomePage';
import {
  Lock,
  X,
  Plus,
  Trash2,
  Edit3,
  Copy,
  Check,
  RotateCcw,
  Settings,
  LogOut,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  FileText,
  Monitor,
  Tablet,
  Smartphone,
  Columns,
  Eye,
  Layers,
  Save,
  History,
  Sun,
  Moon,
  Palette,
  Briefcase,
  ChevronUp,
  ChevronDown
} from 'lucide-react';

export const AdminModal: React.FC = () => {
  const {
    isAdminModalOpen,
    setIsAdminModalOpen,
    isAdminLoggedIn,
    loginAdmin,
    logoutAdmin,
    projects,
    config,
    menuContent,
    addProject,
    updateProject,
    deleteProject,
    moveProject,
    resetProjectsToDefault,
    backupProjects,
    restoreProjectsFromBackup,
    deleteBackup,
    backupInfo,
    updateConfig,
    theme,
    setTheme,
    setIsScreenEditMode,
    storageWarning,
    dismissStorageWarning,
    isServerOnline,
  } = useStudio();

  // Login form state
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [loginMessage, setLoginMessage] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Tabs
  const [activeTab, setActiveTab] = useState<'content' | 'preview' | 'layers' | 'projects' | 'settings'>('content');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  // Project form modal state
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);
  // 새 프로젝트 폼을 열 때 기본 선택될 카테고리 (폼을 연 시점의 필터를 그대로 기억)
  const [formDefaultCategory, setFormDefaultCategory] = useState<string | undefined>(undefined);

  // 포트폴리오 카테고리별 필터 상태 ('all' | 카테고리 key)
  const [projectCategoryFilter, setProjectCategoryFilter] = useState<string>('all');

  // 관리자에서 관리하는 카테고리 목록
  const projectCategories = useMemo(() => {
    const list = menuContent.worksCategories || [];
    if (list.length > 0) return list;
    return [
      { id: 'cat-web', key: 'web', label: '01. WEB DESIGN', desc: '상세페이지 · 배너 · UI/UX' },
      { id: 'cat-promotion', key: 'promotion', label: '02. PROMOTION DESIGN', desc: '이벤트 · 광고 소재 · 프로모션' },
      { id: 'cat-video', key: 'video', label: '03. VIDEO DESIGN', desc: '숏폼 · 릴스 · 모션 그래픽' },
    ];
  }, [menuContent.worksCategories]);

  // 카테고리별 프로젝트 개수 집계
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    projects.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [projects]);

  // 필터가 적용된 프로젝트 목록
  const visibleProjects = useMemo(() => {
    if (projectCategoryFilter === 'all') return projects;
    return projects.filter((p) => p.category === projectCategoryFilter);
  }, [projects, projectCategoryFilter]);
  // Studio config form state
  const [bannerInput, setBannerInput] = useState(config.statusBanner);
  const [emailInput, setEmailInput] = useState(config.email);
  const [phoneInput, setPhoneInput] = useState(config.phone);
  const [kakaoInput, setKakaoInput] = useState(config.kakao);
  const [settingsSaved, setSettingsSaved] = useState(false);

  // 포트폴리오 백업/복원 피드백
  const [backupFeedback, setBackupFeedback] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  const notifyBackup = (type: 'success' | 'error', msg: string) => {
    setBackupFeedback({ type, msg });
    setTimeout(() => setBackupFeedback(null), 4000);
  };

  const handleBackup = () => {
    const res = backupProjects();
    if (res.ok) {
      notifyBackup('success', `백업 완료 · ${res.savedAt} 시점의 포트폴리오 ${projects.length}개를 저장했습니다.`);
    } else {
      notifyBackup('error', res.error || '백업에 실패했습니다.');
    }
  };

  const handleRestore = () => {
    if (!backupInfo) return;
    const ok = confirm(
      `마지막 백업(${backupInfo.savedAt}, ${backupInfo.count}개) 시점으로 되돌리시겠습니까?\n\n현재 포트폴리오의 변경 사항은 사라집니다.`
    );
    if (!ok) return;
    if (restoreProjectsFromBackup()) {
      notifyBackup('success', `백업 시점(${backupInfo.savedAt})의 포트폴리오 ${backupInfo.count}개로 복원했습니다.`);
    } else {
      notifyBackup('error', '복원에 실패했습니다. 백업 데이터를 찾을 수 없습니다.');
    }
  };

  const handleDeleteBackup = () => {
    if (!backupInfo) return;
    if (!confirm(`저장된 백업(${backupInfo.savedAt})을 삭제하시겠습니까?`)) return;
    deleteBackup();
    notifyBackup('success', '백업이 삭제되었습니다.');
  };

  if (!isAdminModalOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoggingIn) return;

    setIsLoggingIn(true);
    setLoginMessage('');
    try {
      // 비밀번호 검증은 서버에서 이루어집니다. (번들에 비밀번호가 없습니다)
      const result = await loginAdmin(passwordInput);
      if (result.ok) {
        setPasswordInput('');
        setLoginError(false);
        setLoginMessage('');
      } else {
        setLoginError(true);
        setLoginMessage(result.message || '비밀번호가 일치하지 않습니다.');
      }
    } finally {
      setIsLoggingIn(false);
    }
  };


  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateConfig({
      statusBanner: bannerInput,
      email: emailInput,
      phone: phoneInput,
      kakao: kakaoInput,
    });
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2500);
  };

  const handleOpenAddProject = () => {
    setEditingProject(null);
    // '카테고리별 포트폴리오 관리' 에서 특정 카테고리를 클릭해 둔 상태라면
    // 새 프로젝트 폼의 카테고리도 그 값으로 미리 선택되게 합니다.
    setFormDefaultCategory(projectCategoryFilter === 'all' ? undefined : projectCategoryFilter);
    setIsProjectFormOpen(true);
  };

  const handleOpenEditProject = (p: Project) => {
    setEditingProject(p);
    // 수정 모드에서는 기존 카테고리를 그대로 쓰므로 기본값을 비웁니다.
    setFormDefaultCategory(undefined);
    setIsProjectFormOpen(true);
  };

  // 프로젝트 복사 (새 프로젝트로 등록)
  const handleDuplicateProject = (p: Project) => {
    const { id: _omitId, ...rest } = p;

    // 갤러리 미디어는 새 ID를 부여해 원본과 독립적으로 관리되도록 합니다.
    const clonedGallery = (p.gallery || []).map((m, i) => ({
      ...m,
      id: `copy-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 7)}`,
    }));

    addProject({
      ...rest,
      title: `${p.title} (복사)`,
      gallery: clonedGallery,
      featured: false,
    });
  };

  const handleSaveProjectForm = (data: Omit<Project, 'id'>) => {
    if (editingProject) {
      updateProject(editingProject.id, data);
    } else {
      addProject(data);
    }
    setIsProjectFormOpen(false);
    setEditingProject(null);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-150">
        <div
          className="relative w-full max-w-5xl bg-[var(--app-surface)] border border-zinc-800 rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden my-auto flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-[var(--app-surface-glass)] shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-[15px] font-bold text-white flex items-center gap-2">
                  <span>스튜디오 관리자 모드</span>
                  <span className="text-[12px] font-mono text-blue-400 font-normal">ADMIN PANEL</span>
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isAdminLoggedIn && (
                <>
                  <button
                    onClick={() => setIsScreenEditMode(true)}
                    className="px-2.5 py-1.5 rounded-lg text-[13px] font-semibold border transition-colors flex items-center gap-1.5 cursor-pointer text-zinc-400 hover:text-white bg-zinc-900 border-zinc-800 hover:bg-zinc-800"
                    title="실제 사이트 화면을 그대로 보면서, 보이는 글자를 클릭해 고칩니다"
                  >
                    <Columns className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">화면에서 편집</span>
                  </button>

                  <button
                    onClick={logoutAdmin}
                    className="px-2.5 py-1.5 rounded-lg text-[13px] text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>로그아웃</span>
                  </button>
                </>
              )}
              <button
                onClick={() => setIsAdminModalOpen(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* 자동 저장 실패 경고 ─────────────────────────────────────────────
              예전에는 저장 실패가 콘솔에만 남아 관리자가 알 수 없었습니다.
              이제 화면 상단에 명확히 표시합니다. */}
          {isAdminLoggedIn && storageWarning && (
            <div
              data-ui="storage-warning"
              className="flex items-start gap-2.5 px-6 py-3 bg-red-950/60 border-b border-red-800/70 text-red-200 shrink-0"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-400" />
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-red-100">자동 저장 실패</p>
                <p className="text-[12px] leading-relaxed text-red-200/90 mt-0.5">
                  {storageWarning.message}
                </p>
              </div>
              <button
                onClick={dismissStorageWarning}
                className="p-1 rounded-md text-red-300 hover:text-white hover:bg-red-900/60 cursor-pointer shrink-0"
                title="경고 닫기"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* If NOT logged in: Password entry screen */}
          {!isAdminLoggedIn ? (
            <div className="p-8 md:p-14 text-center max-w-md mx-auto space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 mx-auto">
                <Lock className="w-6 h-6 text-blue-400" />
              </div>

              <div className="space-y-1.5">
                <h4 className="text-xl font-bold text-white">관리자 인증이 필요합니다</h4>
                <p className="text-[13px] text-zinc-400">
                  포트폴리오 수정과 사이트 설정 변경을 위해 관리자 비밀번호를 입력하세요.
                </p>
              </div>

              {/* 서버 연결 실패 안내.
                  정상 배포(Netlify Functions)에서는 표시되지 않습니다.
                  함수 배포 전이거나 네트워크 장애일 때만 나타납니다. */}
              {!isServerOnline && (
                <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-900/60 text-left text-[12px] text-amber-200 leading-relaxed">
                  <p className="font-bold mb-1">서버에 연결되지 않았습니다</p>
                  <p>
                    지금은 임시로 <strong className="text-amber-100">이 브라우저에만</strong> 저장됩니다.
                    네트워크 상태를 확인한 뒤 새로고침하면, 이후 수정 내용은 모든 방문자에게 반영됩니다.
                  </p>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1 text-left">
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      setLoginError(false);
                    }}
                    placeholder="비밀번호 입력"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-[15px] text-center text-white tracking-widest placeholder:tracking-normal placeholder:text-zinc-600 focus:outline-none focus:border-blue-500 font-mono"
                    autoFocus
                  />
                  {loginError && (
                    <p className="text-[13px] text-red-400 flex items-center justify-center gap-1 pt-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{loginMessage || '비밀번호가 일치하지 않습니다.'}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isLoggingIn || !passwordInput}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed text-white text-[13px] font-bold rounded-xl transition-colors cursor-pointer shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2"
                >
                  {isLoggingIn && (
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  )}
                  <span>{isLoggingIn ? '확인 중…' : '관리자 대시보드 로그인'}</span>
                </button>

                {/* 인증 방식 안내: 평문 비밀번호는 어디에도 저장하지 않습니다 */}
                <p className="text-[12px] text-zinc-600 leading-relaxed">
                  비밀번호 평문은 저장되지 않으며, 서버에서 해시로만 검증합니다. 로그인 상태는 12시간 동안 유지됩니다.
                </p>
              </form>
            </div>
          ) : (
            /* Logged In Dashboard with Tabs */
            <div className="p-6 md:p-8 space-y-6 max-h-[82vh] overflow-y-auto">
              {/* Navigation Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4 shrink-0">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setActiveTab('content')}
                    className={`px-3.5 py-2 rounded-xl text-[13px] font-bold transition-colors flex items-center gap-1.5 cursor-pointer ${
                      activeTab === 'content'
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                        : 'text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800'
                    }`}
                  >
                    <FileText className="w-4 h-4" />
                    <span>메뉴 & 카테고리 관리 (위치·삭제·수정)</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('preview')}
                    className={`px-3.5 py-2 rounded-xl text-[13px] font-bold transition-colors flex items-center gap-1.5 cursor-pointer ${
                      activeTab === 'preview'
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                        : 'text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800'
                    }`}
                  >
                    <Eye className="w-4 h-4 text-emerald-400" />
                    <span>전체 홈 실시간 뷰어</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('layers')}
                    className={`px-3.5 py-2 rounded-xl text-[13px] font-bold transition-colors flex items-center gap-1.5 cursor-pointer ${
                      activeTab === 'layers'
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                        : 'text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800'
                    }`}
                  >
                    <Layers className="w-4 h-4 text-amber-400" />
                    <span>홈 레이어 편집</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('projects')}
                    className={`px-3.5 py-2 rounded-xl text-[13px] font-bold transition-colors flex items-center gap-1.5 cursor-pointer ${
                      activeTab === 'projects'
                        ? 'bg-blue-600 text-white'
                        : 'text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800'
                    }`}
                  >
                    <Briefcase className="w-4 h-4" />
                    <span>포트폴리오 관리 ({projects.length})</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('settings')}
                    className={`px-3.5 py-2 rounded-xl text-[13px] font-bold transition-colors flex items-center gap-1.5 cursor-pointer ${
                      activeTab === 'settings'
                        ? 'bg-blue-600 text-white'
                        : 'text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800'
                    }`}
                  >
                    <Settings className="w-4 h-4" />
                    <span>스튜디오 설정</span>
                  </button>
                </div>

                {activeTab === 'projects' && (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={handleOpenAddProject}
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-[13px] font-bold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>새 프로젝트 등록</span>
                    </button>

                    <button
                      onClick={handleBackup}
                      className="px-3 py-1.5 bg-emerald-950/60 hover:bg-emerald-900/70 text-emerald-300 border border-emerald-800/80 text-[13px] font-semibold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                      title="현재 포트폴리오 상태를 백업합니다"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>백업</span>
                    </button>

                    <button
                      onClick={handleRestore}
                      disabled={!backupInfo}
                      className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 text-[13px] font-semibold rounded-lg transition-colors flex items-center gap-1 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                      title={
                        backupInfo
                          ? `마지막 백업(${backupInfo.savedAt}) 시점으로 복원합니다`
                          : '저장된 백업이 없습니다. 먼저 [백업]을 눌러 주세요.'
                      }
                    >
                      <History className="w-3.5 h-3.5" />
                      <span>복원</span>
                    </button>

                    <button
                      onClick={() => {
                        const extra = backupInfo
                          ? `\n\n초기화 후 [복원] 버튼으로 마지막 백업(${backupInfo.savedAt}) 시점으로 되돌릴 수 있습니다.`
                          : '\n\n주의: 저장된 백업이 없어 되돌릴 수 없습니다. 먼저 [백업]을 눌러 주세요.';
                        if (confirm(`모든 포트폴리오를 초기 대표 프로젝트 목록으로 초기화하시겠습니까?${extra}`)) {
                          resetProjectsToDefault();
                        }
                      }}
                      className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 border border-zinc-800 text-[13px] rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                      title="초기 데이터 복원"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>초기화</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Tab 2: Projects Management — 카테고리별 관리 */}
              {activeTab === 'projects' && (
                <div className="space-y-4">
                  {/* 백업 피드백 메시지 */}
                  {backupFeedback && (
                    <div
                      className={`p-3 rounded-xl border text-[13px] flex items-center gap-2 ${
                        backupFeedback.type === 'success'
                          ? 'bg-emerald-950/60 border-emerald-800/80 text-emerald-300'
                          : 'bg-red-950/60 border-red-800/80 text-red-300'
                      }`}
                    >
                      {backupFeedback.type === 'success' ? (
                        <Check className="w-4 h-4 shrink-0" />
                      ) : (
                        <AlertCircle className="w-4 h-4 shrink-0" />
                      )}
                      <span>{backupFeedback.msg}</span>
                    </div>
                  )}

                  {/* 백업 상태 표시 */}
                  <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-850 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[12px]">
                      <History className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                      {backupInfo ? (
                        <span className="text-zinc-400">
                          마지막 백업:{' '}
                          <strong className="text-zinc-200">{backupInfo.savedAt}</strong>
                          <span className="text-zinc-500"> · {backupInfo.count}개 프로젝트</span>
                        </span>
                      ) : (
                        <span className="text-zinc-500">
                          저장된 백업이 없습니다. 초기화 전에 [백업]을 눌러 두세요.
                        </span>
                      )}
                    </div>
                    {backupInfo && (
                      <button
                        onClick={handleDeleteBackup}
                        className="text-[12px] text-zinc-500 hover:text-red-400 transition-colors cursor-pointer self-start sm:self-auto shrink-0"
                      >
                        백업 삭제
                      </button>
                    )}
                  </div>

                  {/* 카테고리별 필터 탭 */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-semibold text-zinc-300 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-blue-400" />
                        <span>카테고리별 포트폴리오 관리</span>
                      </span>
                      <span className="text-[12px] font-mono text-zinc-500">
                        총 {projects.length}개 · {projectCategories.length}개 카테고리
                      </span>
                    </div>

                    <p className="text-[12px] text-zinc-500 leading-relaxed">
                      각 항목 앞의 <span className="text-zinc-300">▲ ▼</span> 로 작업물 순서를 바꿉니다.
                      바꾸는 즉시 자동 저장되며, 카테고리를 골랐을 때는 그 카테고리 안에서만 움직입니다.
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-zinc-950 border border-zinc-850 rounded-xl">
                      <button
                        onClick={() => setProjectCategoryFilter('all')}
                        className={`px-3 py-1.5 text-[13px] font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                          projectCategoryFilter === 'all'
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                        }`}
                      >
                        전체 ({projects.length})
                      </button>

                      {projectCategories.map((cat) => {
                        const count = categoryCounts[cat.key] || 0;
                        const isActive = projectCategoryFilter === cat.key;
                        return (
                          <button
                            key={cat.id || cat.key}
                            onClick={() => setProjectCategoryFilter(cat.key)}
                            title={cat.desc}
                            className={`px-3 py-1.5 text-[13px] font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                              isActive
                                ? 'bg-blue-600 text-white shadow-sm'
                                : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                            }`}
                          >
                            <span>{cat.label}</span>
                            <span
                              className={`text-[12px] font-mono px-1.5 py-0.5 rounded ${
                                isActive ? 'bg-blue-500/40 text-white' : 'bg-zinc-900 text-zinc-500'
                              }`}
                            >
                              {count}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 선택된 카테고리 안내 */}
                  {projectCategoryFilter !== 'all' && (
                    <div className="p-3 rounded-xl bg-blue-950/20 border border-blue-900/40 text-[12px] text-blue-300">
                      <strong className="text-blue-200">
                        {projectCategories.find((c) => c.key === projectCategoryFilter)?.label}
                      </strong>{' '}
                      카테고리 · {visibleProjects.length}개 프로젝트
                      {projectCategories.find((c) => c.key === projectCategoryFilter)?.desc && (
                        <span className="text-zinc-400">
                          {' '}
                          — {projectCategories.find((c) => c.key === projectCategoryFilter)?.desc}
                        </span>
                      )}
                    </div>
                  )}

                  {/* 프로젝트 목록 */}
                  {visibleProjects.length === 0 ? (
                    <div className="p-12 text-center rounded-2xl bg-zinc-950 border border-zinc-900 space-y-2">
                      <p className="text-[13px] text-zinc-500">
                        {projectCategoryFilter === 'all'
                          ? '등록된 포트폴리오가 없습니다.'
                          : '이 카테고리에 등록된 프로젝트가 없습니다.'}
                      </p>
                      <button
                        onClick={handleOpenAddProject}
                        className="text-[13px] text-blue-400 hover:underline cursor-pointer"
                      >
                        새 프로젝트 등록하기
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {visibleProjects.map((p, visibleIndex) => (
                        <div
                          key={p.id}
                          className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 flex gap-3 sm:gap-4 items-center justify-between"
                        >
                          {/* 순서 이동 (▲▼) — 같은 카테고리 안에서 바로 위/아래 항목과 자리를 바꿉니다.
                              바꾸는 즉시 자동 저장되어 모든 방문자 화면에 반영됩니다. */}
                          <div className="flex flex-col items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => moveProject(p.id, 'up', projectCategoryFilter)}
                              disabled={visibleIndex <= 0}
                              className="p-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer disabled:opacity-25 disabled:cursor-not-allowed disabled:hover:bg-zinc-900"
                              title="순서를 한 칸 올립니다 (같은 카테고리 안에서)"
                              aria-label={`${p.title} 위로 이동`}
                            >
                              <ChevronUp className="w-4 h-4" />
                            </button>
                            <span className="text-[12px] font-mono text-zinc-600 tabular-nums">
                              {visibleIndex + 1}
                            </span>
                            <button
                              type="button"
                              onClick={() => moveProject(p.id, 'down', projectCategoryFilter)}
                              disabled={visibleIndex >= visibleProjects.length - 1}
                              className="p-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer disabled:opacity-25 disabled:cursor-not-allowed disabled:hover:bg-zinc-900"
                              title="순서를 한 칸 내립니다 (같은 카테고리 안에서)"
                              aria-label={`${p.title} 아래로 이동`}
                            >
                              <ChevronDown className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center gap-3 overflow-hidden">
                            <img
                              src={p.image}
                              alt={p.title}
                              className="w-16 h-16 rounded-xl object-cover shrink-0 border border-zinc-800"
                              referrerPolicy="no-referrer"
                            />
                            <div className="space-y-1 min-w-0">
                              <span className="text-[12px] font-mono text-blue-400 block">
                                {p.categoryLabel}
                              </span>
                              <h4 className="text-[15px] font-bold text-white truncate">{p.title}</h4>                              {p.subtitle && (
                                <p className="text-[13px] text-zinc-400 truncate">{p.subtitle}</p>
                              )}
                              <div className="flex items-center gap-1.5 pt-0.5">
                                {p.impactMetric && (
                                  <span className="text-[12px] text-blue-400 font-semibold">
                                    {p.impactMetric.value} ({p.impactMetric.label})
                                  </span>
                                )}
                                {p.gallery && p.gallery.length > 0 && (
                                  <span className="text-[12px] text-zinc-400 font-mono">
                                    · 미디어 {p.gallery.length}개
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => handleDuplicateProject(p)}
                              className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                              title="복사하기 (같은 내용으로 새 프로젝트 등록)"
                            >
                              <Copy className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleOpenEditProject(p)}
                              className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                              title="수정하기"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                if (confirm(`'${p.title}' 프로젝트를 삭제하시겠습니까?`)) {
                                  deleteProject(p.id);
                                }
                              }}
                              className="p-2 rounded-lg bg-zinc-900 hover:bg-red-950 text-zinc-400 hover:text-red-400 transition-colors cursor-pointer"
                              title="삭제하기"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab: Menu & Category Content Editor */}
              {activeTab === 'content' && <MenuContentEditor />}

              {/* Tab: Home Layer Editor (생성/삭제/편집) */}
              {activeTab === 'layers' && <LayerPanel />}

              {/* Tab: Entire Live Home Preview */}
              {activeTab === 'preview' && (
                <div className="space-y-4">
                  {/* Top Bar with Device Viewport Selector */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-zinc-950 border border-zinc-800 rounded-2xl text-[13px]">
                    <div className="flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-sm shadow-emerald-500/50" />
                      <div>
                        <strong className="text-white text-[13px] block">전체 홈 실시간 라이브 뷰어</strong>
                        <span className="text-[12px] text-zinc-400">
                          수정한 메뉴 순서, 카테고리, 텍스트가 실시간으로 반영된 실제 메인 홈 화면입니다.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 p-1 bg-zinc-900 border border-zinc-800 rounded-xl">
                      <button
                        onClick={() => setPreviewDevice('desktop')}
                        className={`px-3 py-1.5 rounded-lg text-[13px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                          previewDevice === 'desktop'
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        <Monitor className="w-3.5 h-3.5" />
                        <span>데스크톱 (100%)</span>
                      </button>

                      <button
                        onClick={() => setPreviewDevice('tablet')}
                        className={`px-3 py-1.5 rounded-lg text-[13px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                          previewDevice === 'tablet'
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        <Tablet className="w-3.5 h-3.5" />
                        <span>태블릿 (768px)</span>
                      </button>

                      <button
                        onClick={() => setPreviewDevice('mobile')}
                        className={`px-3 py-1.5 rounded-lg text-[13px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                          previewDevice === 'mobile'
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        <Smartphone className="w-3.5 h-3.5" />
                        <span>모바일 (390px)</span>
                      </button>
                    </div>
                  </div>

                  {/* Device Viewport Window Frame */}
                  <div className="p-3 sm:p-5 bg-zinc-950/70 rounded-3xl border border-zinc-850 flex justify-center overflow-x-auto min-h-[500px]">
                    <div
                      className={`transition-all duration-300 bg-[var(--app-bg)] border border-zinc-800 rounded-2xl overflow-y-auto max-h-[72vh] shadow-2xl relative ${
                        previewDevice === 'mobile'
                          ? 'w-[390px] px-2'
                          : previewDevice === 'tablet'
                          ? 'w-[768px] px-4'
                          : 'w-full'
                      }`}
                    >
                      {/* Inner live home preview */}
                      <HomePage />
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: Studio Settings */}
              {activeTab === 'settings' && (
                <form onSubmit={handleSaveSettings} className="space-y-6 max-w-2xl">
                  {/* ── 메인 맨 상단 이미지 (히어로) ───────────────────────── */}
                  <HeroImageEditor />

                  {/* ── 사이트 테마 (다크 / 화이트) ───────────────────────── */}
                  <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
                    <div className="flex items-center gap-2">
                      <Palette className="w-4 h-4 text-blue-400" />
                      <span className="text-[13px] font-bold text-white">홈페이지 디자인 테마</span>
                      <span className="text-[12px] font-mono text-zinc-500 ml-auto">
                        {theme === 'dark' ? 'DARK MODE' : 'LIGHT MODE'}
                      </span>
                    </div>
                    <p className="text-[12px] text-zinc-400">
                      사이트 전체(홈 · 서브 페이지 · 관리자 패널)의 색상 테마를 선택합니다. 변경 즉시 적용되며 자동 저장됩니다.
                    </p>

                    <div className="grid grid-cols-2 gap-3">
                      {/* 다크 모드 카드 */}
                      <button
                        type="button"
                        onClick={() => setTheme('dark')}
                        className={`p-3 rounded-xl border-2 text-left transition-all cursor-pointer ${
                          theme === 'dark'
                            ? 'border-blue-500 bg-zinc-900 shadow-lg shadow-blue-600/20'
                            : 'border-zinc-800 bg-zinc-950 hover:border-zinc-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <Moon className="w-4 h-4 text-blue-400" />
                          {theme === 'dark' && <Check className="w-4 h-4 text-blue-400" />}
                        </div>
                        {/* 미리보기 스와치 */}
                        <div className="rounded-lg overflow-hidden border border-zinc-700 mb-2">
                          <div className="h-8 bg-[#0b0c10] flex items-center px-2 gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                            <span className="h-1 w-6 rounded bg-zinc-600" />
                          </div>
                          <div className="h-5 bg-[#0e0f14] px-2 flex items-center">
                            <span className="h-1 w-10 rounded bg-zinc-700" />
                          </div>
                        </div>
                        <div className="text-[13px] font-bold text-white">다크 모드</div>
                        <div className="text-[12px] text-zinc-500">기본 블랙 테마</div>
                      </button>

                      {/* 화이트 모드 카드 */}
                      <button
                        type="button"
                        onClick={() => setTheme('light')}
                        className={`p-3 rounded-xl border-2 text-left transition-all cursor-pointer ${
                          theme === 'light'
                            ? 'border-blue-500 bg-zinc-900 shadow-lg shadow-blue-600/20'
                            : 'border-zinc-800 bg-zinc-950 hover:border-zinc-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <Sun className="w-4 h-4 text-amber-400" />
                          {theme === 'light' && <Check className="w-4 h-4 text-blue-400" />}
                        </div>
                        {/* 미리보기 스와치 */}
                        <div className="rounded-lg overflow-hidden border border-zinc-700 mb-2">
                          <div className="h-8 bg-[#eef0f4] flex items-center px-2 gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                            <span className="h-1 w-6 rounded bg-zinc-500" />
                          </div>
                          <div className="h-5 bg-white px-2 flex items-center">
                            <span className="h-1 w-10 rounded bg-zinc-300" />
                          </div>
                        </div>
                        <div className="text-[13px] font-bold text-white">화이트 모드</div>
                        <div className="text-[12px] text-zinc-500">밝은 라이트 테마</div>
                      </button>
                    </div>

                    <p className="text-[12px] text-zinc-500 leading-relaxed">
                      ※ 사진 위에 겹치는 배지·버튼 영역은 가독성을 위해 두 테마 모두 어두운 배경을 유지합니다.
                    </p>
                  </div>

                  {settingsSaved && (
                    <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-800/80 text-[13px] text-emerald-300 flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      <span>스튜디오 설정 정보가 성공적으로 저장되었습니다.</span>
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-[13px] font-semibold text-zinc-300">
                      상단 상태 공지 배너 문구
                    </label>
                    <input
                      type="text"
                      value={bannerInput}
                      onChange={(e) => setBannerInput(e.target.value)}
                      placeholder="예: 2026 Q2 신규 프로젝트 예약 접수 중 · 평균 회신 2시간 이내"
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-[13px] text-white focus:outline-none focus:border-blue-500"
                    />
                    <p className="text-[12px] text-zinc-500">웹사이트 최상단에 얇은 띠 배너로 노출됩니다.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[13px] font-semibold text-zinc-300">대표 이메일</label>
                      <input
                        type="email"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-[13px] text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[13px] font-semibold text-zinc-300">대표 전화번호</label>
                      <input
                        type="text"
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-[13px] text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[13px] font-semibold text-zinc-300">카카오톡 채널 ID</label>
                    <input
                      type="text"
                      value={kakaoInput}
                      onChange={(e) => setKakaoInput(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-[13px] text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-[13px] font-bold rounded-xl transition-colors cursor-pointer shadow-lg shadow-blue-600/30"
                  >
                    설정 변경사항 저장
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Project Form Modal for Add/Edit */}
      {isProjectFormOpen && (
        <ProjectFormModal
          projectToEdit={editingProject}
          defaultCategory={formDefaultCategory}
          onSave={handleSaveProjectForm}
          onClose={() => setIsProjectFormOpen(false)}
        />
      )}
    </>
  );
};
