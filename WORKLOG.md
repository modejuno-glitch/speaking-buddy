# Speaking Buddy 작업 기록

최종 정리일: 2026-12-09

## 다음 작업을 시작할 때 먼저 할 일

**사용자에게 아직 만들지 않은 추임새 영상을 제미나이로 만들어 달라고 요청하기.**

현재 영상이 있는 추임새는 7개예요. 아래 1개가 더 필요해요.

| 새 파일 이름 | 말할 문장 | 지금 상태 |
|---|---|---|
| `react8.mp4` | Uh-huh. | 영상 없음 (예비 음성만 있음) |

- 만드는 방법은 아래 [제미나이 영상 프롬프트](#제미나이-영상-프롬프트)를 참고하세요.
- **기존 영상과 같은 사진(첫 장면)**으로 만들어야 같은 사람, 같은 배경이 유지돼요.
- 만든 영상은 구글 드라이브의 `AI서버\개인용\speaking-buddy\videos` 폴더에 넣어 달라고 요청하세요. 원본 보관용 폴더예요.
- 영상이 오면 [새 추임새 영상 넣는 방법](#새-추임새-영상-넣는-방법)대로 처리하세요.

---

## 앱 소개

API를 쓰지 않는 영어 말하기 연습 웹앱이에요.

- 영상통화처럼 화면 가득 상대방(Emma)이 나와요.
- 내가 영어로 말하는 동안 Emma는 고개를 끄덕이며 들어요.
- 다 말하고 **다 말했어요** 버튼을 누르면 "Oh really?" 같은 짧은 추임새로 반응해요.
- 내 말을 듣거나 분석하지 않아요. 마이크도 쓰지 않아요.

| 항목 | 내용 |
|---|---|
| 웹앱 주소 | https://modejuno-glitch.github.io/speaking-buddy/ |
| GitHub 저장소 | https://github.com/modejuno-glitch/speaking-buddy (공개) |
| 코드 폴더 (로컬) | `C:\Users\최수연\Projects\speaking-buddy` |
| 원본 영상 보관 | `C:\Users\최수연\Desktop\AI서버\개인용\speaking-buddy\videos` (구글 드라이브 연동) |
| 주 사용 기기 | 갤럭시 (안드로이드, 크롬) |

> 구글 드라이브 연동 폴더에서는 git 작업이 꼬일 수 있어서, 코드는 로컬 폴더에서 관리하고 커밋·푸시해요.

## 파일 구성

| 파일 | 설명 |
|---|---|
| `index.html` | 앱 화면과 동작 전부. 맨 아래 `CONFIG`에서 영상과 자막을 지정 |
| `clips/listen.mp4` | 듣는 모습 영상 (10초 반복, 소리 없음) |
| `clips/react1~7.mp4` | 추임새 영상 (말하는 부분만 잘라 배경음을 정리한 것, 각 약 2.5초) |
| `audio/react1~8.wav` | 예비 음성. 영상 재생이 실패하면 사용 (윈도우 기본 음성 Zira로 만듦) |
| `manifest.webmanifest` | 홈 화면 앱 설정 (이름, 아이콘, 전체 화면, 세로 고정) |
| `icons/bubble-*.png` | 앱 아이콘 (파랑 바탕 말풍선). 원본 그림은 `icons/icon.svg` |
| `sw.js` | 오프라인 실행용. **파일을 바꾸면 안의 `VERSION`을 꼭 올릴 것** |

## 지금 들어 있는 추임새

| 영상 | 자막 | 원본에서 말하는 구간 |
|---|---|---|
| `react1.mp4` | Oh really? | 1.26 ~ 1.95초 |
| `react2.mp4` | Interesting! | 1.31 ~ 2.05초 |
| `react3.mp4` | Go ahead. | 1.08 ~ 1.86초 |
| `react4.mp4` | Wow, tell me more. | 0.98 ~ 2.33초 |
| `react5.mp4` | I see. | 1.21 ~ 1.82초 |
| `react6.mp4` | That makes sense. | 1.18 ~ 2.12초 |
| `react7.mp4` | Ah, okay. | 1.13 ~ 2.26초 |

> 원래 계획은 react4가 "I see."였는데, 제미나이 영상은 "Wow, tell me more."로 나와서 자막을 맞췄어요.

## 지금까지 한 작업

1. **계획**: 처음에는 마이크로 말이 끝났는지 알아내려 했어요. 버튼 방식이 더 간단하고 정확해서 **"다 말했어요" 버튼 방식**으로 정했어요. 내 얼굴(웹캠)은 쓰지 않아요.
2. **첫 화면**: 휴대폰 영상통화 모양 화면을 만들고, 영상이 오기 전까지 임시 그림을 썼어요.
3. **소리 문제 해결**: 휴대폰이 기계 음성을 막아서 소리가 안 났어요. 버튼을 누르는 순간 재생하도록 바꾸고, 예비 음성은 소리 파일로 만들어 넣었어요.
4. **제미나이 영상 적용**: 사진 한 장을 만든 뒤 그 사진으로 영상을 만드는 방식을 썼어요. 그래서 모든 영상의 사람, 옷, 배경이 같아요.
5. **배경음 정리 + 용량 줄이기**: ffmpeg로 추임새 영상에서 말하는 부분만 잘라냈어요. 말 앞뒤는 무음으로, 말하는 동안의 잡음은 줄였어요. 용량은 약 35MB에서 약 3MB로 줄었어요.
6. **웹앱으로 만들기**: GitHub Pages에 올리고, 홈 화면에 설치할 수 있게 했어요. 오프라인 실행도 돼요.
7. **아이콘 변경**: 사람 얼굴이 부담스러워서 회화 앱 느낌의 말풍선 아이콘으로 바꿨어요.
8. **아이콘 반영 문제 해결**: 오프라인 저장소가 예전 아이콘을 계속 줘서, 화면·설정·아이콘은 인터넷에서 먼저 받게 바꿨어요.
9. **앱 닫기**: 통화를 끝내면 결과 화면에 "다시 시작"과 "앱 닫기"가 나와요. 갤럭시에서는 앱이 스스로 꺼지는 게 막혀 있어서 **뒤로 가기로 닫히는 것**을 확인했어요. 통화 중에 뒤로 가기를 누르면 통화가 끝나요.
10. **추임새 영상 3개 추가 (12/9)**: I see. / That makes sense. / Ah, okay. 영상을 같은 방법으로 정리해서 넣었어요. 추임새가 7개가 됐어요.

## 알려진 점

- 갤럭시에서 **앱 닫기** 버튼으로는 앱이 꺼지지 않아요. 안내 문구가 나오고, 뒤로 가기로 닫혀요. 브라우저 보안 규칙이라 고칠 수 없어요.
- 바뀐 내용은 앱을 **최근 앱 목록에서 완전히 닫았다가 다시 열어야** 적용돼요. 서버가 화면을 최대 10분 동안 기억해서 바로 안 바뀔 수도 있어요.
- 예비 음성(Zira)은 기계 음성이라 어색해요. 영상이 정상 재생되면 쓰이지 않아요.

---

## 새 추임새 영상 넣는 방법

ffmpeg 위치 (winget `Gyan.FFmpeg`로 설치):
`C:\Users\최수연\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.1-full_build\bin`

1. **말하는 구간 찾기**: 말 앞뒤가 조용하면 `-40dB`, 배경음이 크면 `-30dB`로 찾아요.
   ```
   ffmpeg -nostdin -i reactN.mp4 -af "silencedetect=noise=-40dB:d=0.15" -f null -
   ```
2. **자르고 소리 정리하기**: 시작은 0.5초, 길이는 (말 끝 + 1초 - 시작)으로 해요. 페이드 시점은 잘린 영상 기준이에요.
   - 페이드 인: 말 시작 - 시작 - 0.12
   - 페이드 아웃: 말 끝 - 시작 + 0.05
   ```
   ffmpeg -nostdin -y -ss 0.5 -i reactN.mp4 -t 2.5 \
     -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -profile:v high -movflags +faststart \
     -af "highpass=f=90,afftdn=nr=14:nf=-45:tn=1,afade=t=in:st=0.64:d=0.08,afade=t=out:st=1.50:d=0.18" \
     -ac 1 -ar 48000 -c:a aac -b:a 96k clips/reactN.mp4
   ```
   - `-nostdin`을 빼먹으면 여러 파일을 연달아 처리할 때 입력이 꼬여요.
3. **잘 됐는지 확인**: 말 앞뒤가 무음인지 봐요.
   ```
   ffmpeg -nostdin -i clips/reactN.mp4 -af "silencedetect=noise=-60dB:d=0.1" -f null -
   ```
4. **`index.html`의 `CONFIG.reactions`** 해당 줄에 `video:'clips/reactN.mp4'`를 넣어요. 자막은 실제로 말한 문장으로 맞춰요.
5. **`sw.js`**: `FILES` 목록에 새 영상을 추가하고, `VERSION`을 올려요.
6. 커밋하고 푸시해요. 배포는 1~2분 걸려요.

## 제미나이 영상 프롬프트

모든 영상은 **1단계에서 고른 같은 사진을 첫 장면으로 넣고**, **세로(9:16)**로 만들어요.

### 1단계: 사람 사진

```
A photorealistic vertical 9:16 portrait, framed like a smartphone front-camera video call. A friendly woman in her early 30s with shoulder-length dark brown hair, wearing a simple light-gray knit sweater, sitting at home. She looks directly into the camera with a warm, attentive expression, mouth closed, slight natural smile. Head and shoulders centered, eyes in the upper third of the frame. Soft natural daylight from a window on the left, a cozy blurred living room in the background. Natural skin texture, no makeup look, realistic, not a model photoshoot. No text, no logos.
```

### 듣는 모습

```
Use the attached image as the first frame. Vertical 9:16 video call, static camera, no camera movement. The woman is silently listening to someone talking to her. She keeps eye contact with the camera, blinks naturally, and gives two or three small, slow nods of understanding with a gentle, interested expression. Her mouth stays closed the whole time; she does not speak. Very subtle natural movement only. The video ends in exactly the same pose as the first frame: looking at the camera, mouth closed, slight smile. Audio: quiet room tone only, no speech, no music. No subtitles, no text on screen.
```

### 추임새 (따옴표 안 문장만 바꿔서 사용)

```
Use the attached image as the first frame. Vertical 9:16 video call, static camera, no camera movement. At about one second in, the woman reacts naturally to what she just heard and says: "I see." She speaks in a warm, friendly, natural American English voice, with matching facial expression and slight head movement. After speaking, she returns to a calm listening pose and stays still, looking at the camera with her mouth closed and a slight smile until the end. The video ends in exactly the same pose as the first frame. Audio: only her voice and quiet room tone, no music, no other voices. No subtitles, no text on screen.
```

고를 때 확인할 것:
- 목소리가 기존 영상과 비슷한가
- 처음과 끝이 같은 자세인가
- 화면에 자막이 생기지 않았나
