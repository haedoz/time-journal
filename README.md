# 모먼트 웹앱 사용법

채팅형 일기 웹앱이야. GitHub Pages에 올려서 폰·맥북·아이패드에서 같은 일기를 쓸 수 있어.

## 1. 웹앱 올리기 (공개 레포 또는 기존 Pages 레포)

1. GitHub에서 웹앱용 레포를 만들어. (예: `shh-diary`)
   - GitHub Pages는 무료 계정에서 공개 레포만 되니까, 이 레포에는 앱 파일만 들어가고 일기 데이터는 안 들어가.
2. 이 zip 안 파일 전부를 레포 루트에 올려. (`index.html`이 루트에 있어야 해)
3. 레포 **Settings → Pages → Branch: main / (root)** 로 켜.
4. 잠시 뒤 `https://<아이디>.github.io/shh-diary/` 로 열려.
5. 아이폰 Safari에서 열고 공유 → **홈 화면에 추가** 하면 앱처럼 쓸 수 있어.

## 2. 일기 데이터용 비공개 레포 만들기

1. GitHub에서 **Private** 레포를 하나 만들어. (예: `diary-data`)
   - README를 포함해서 만들면 기본 브랜치(main)가 생겨.
2. 이 레포에는 일기 JSON과 사진·영상이 저장돼. 절대 공개로 바꾸지 마.

## 3. 토큰 발급 (비공개 레포 하나에만 허용)

1. GitHub **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**
2. **Repository access: Only select repositories** → 위에서 만든 비공개 레포 하나만 선택
3. **Permissions → Repository permissions → Contents: Read and write**
4. 발급된 토큰을 복사해. (다시 볼 수 없으니 바로 다음 단계로)

## 4. 앱에서 연결

1. 웹앱 열기 → 오른쪽 위 **설정(톱니)** → **동기화** 칸
2. **이름**: 아무 이름이나 (예: `haedo`). 기기마다 같은 이름을 써야 같은 일기를 봐.
3. **GitHub 토큰**: 발급한 토큰 붙여넣기
4. **저장하고 동기화** 누르기
5. 다른 기기에서도 같은 이름+토큰을 넣으면 동기화돼.

토큰은 각 기기의 브라우저(localStorage)에만 저장되고, 레포나 서버에 올라가지 않아.

## 참고

- 비밀번호는 설정 → 개인정보 보호에서 숫자 4자리 PIN으로 켤 수 있어. PIN을 켜면 Face ID/Touch ID로 여는 것도 기기마다 등록할 수 있어(자격증명은 그 기기에만 저장되고 동기화·백업에는 안 들어가).
- Face ID, iCloud 백업, 홈 위젯, 매일 알림은 웹앱이라 없어.
- 백업 내보내기/복원은 설정 → 백업에서 JSON 파일로 할 수 있어.
- 사진은 올릴 때 자동으로 줄여서 저장해. 영상은 원본 그대로라 큰 영상은 동기화가 느릴 수 있어.
- 내 폰트 업로드는 woff2·woff·ttf·otf, 최대 10MB까지 돼. 폰트 본문은 localStorage에 넣지 않고 기기 저장소에 따로 보관하며, 동기화를 켜면 비공개 레포에도 별도 파일로 올라가.
