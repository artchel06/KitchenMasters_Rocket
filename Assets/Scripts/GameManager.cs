using System.Collections;
using TMPro;
using UnityEngine;
using UnityEngine.SceneManagement;

public class GameManager : MonoBehaviour
{
    public static GameManager Instance;
    public GameObject endPanel;
    public GameObject failPanel;
    public GameObject endPanel2;
    public bool end;
    public GameObject hand;
    public bool enableSound;
    public StartClickHandler startClickHandler;
    public GameObject mainCanvas;
    public GameObject gamePlayCanvas;
    public DraggableImage currentlyDragged;
    public bool isAnimating;
    public GameObject niceMatch;
    public GameObject noMatch;
    public GameObject gamePlayPanel1;
    public GameObject gamePlayPanel2;
    public GameObject gamePlayPanel3;
    public GameObject gamePlayPanel4;
    public GameObject gamePlayPanel5;
    public GameObject gamePlayPanel6;
    public GameObject gamePlayPanel7;
    public GameObject gamePlayPanel8;
    public GameObject currentGamePlayPanel;
    public GameObject startBtn;
    public int level;
    public int score;
    public TMP_Text scoreTxt;
    public GameObject RockParticle;
    public GameObject snake;
    public enum GameState { MainMenu, Playing, Paused, GameOver }
    public GameState CurrentState { get; private set; }
    public int currentScore;
    public int CurrentScore {
        get { return currentScore; }
        set {
            currentScore = value;
        }
    }

    private void Awake()
    {
        // Singleton setup
        if (Instance == null)
        {
            Instance = this;
            DontDestroyOnLoad(gameObject);
        }
        else
        {
            Destroy(gameObject);
        }
    }
    private void Start()
    {
        ChangeState(GameState.MainMenu);
        TaskManager.Instance.RunUntil(() => level == 1, () => {
            gamePlayPanel1.SetActive(true);
            currentGamePlayPanel = gamePlayPanel1;
            ChangeImageRow();
        }
        );
        TaskManager.Instance.RunUntil(() => level == 2, () => {
            gamePlayPanel1.SetActive(false);
            AudioManager.Instance.PlaySFX("OnRock");
            RockParticle.SetActive(true);
            gamePlayPanel2.SetActive(true);
            currentGamePlayPanel = gamePlayPanel2;
            ChangeImageRow();
        }
        );
        TaskManager.Instance.RunUntil(() => level == 3, () => {
            gamePlayPanel2.SetActive(false);
            AudioManager.Instance.PlaySFX("OnRock");
            RockParticle.SetActive(true);
            gamePlayPanel3.SetActive(true);
            currentGamePlayPanel = gamePlayPanel3;
            ChangeImageRow();
        }
        );
        TaskManager.Instance.RunUntil(() => level == 4, () => {
            gamePlayPanel3.SetActive(false);
            AudioManager.Instance.PlaySFX("OnRock");
            RockParticle.SetActive(true);
            gamePlayPanel4.SetActive(true);
            currentGamePlayPanel = gamePlayPanel4;
            ChangeImageRow();
        }
        );
        TaskManager.Instance.RunUntil(() => level == 5, () => {
            gamePlayPanel4.SetActive(false);
            AudioManager.Instance.PlaySFX("OnRock");
            RockParticle.SetActive(true);
            gamePlayPanel5.SetActive(true);
            currentGamePlayPanel = gamePlayPanel5;
            ChangeImageRow();
        }
        );
        TaskManager.Instance.RunUntil(() => level == 6, () => {
            gamePlayPanel5.SetActive(false);
            AudioManager.Instance.PlaySFX("OnRock");
            RockParticle.SetActive(true);
            gamePlayPanel6.SetActive(true);
            currentGamePlayPanel = gamePlayPanel6;
            ChangeImageRow();
        }
        );
        TaskManager.Instance.RunUntil(() => level == 7, () => {
            gamePlayPanel6.SetActive(false);
            AudioManager.Instance.PlaySFX("OnRock");
            RockParticle.SetActive(true);
            gamePlayPanel7.SetActive(true);
            currentGamePlayPanel = gamePlayPanel7;
            ChangeImageRow();
        }
        );
        TaskManager.Instance.RunUntil(() => level == 8, () => {
            gamePlayPanel7.SetActive(false);
            AudioManager.Instance.PlaySFX("OnRock");
            RockParticle.SetActive(true);
            gamePlayPanel8.SetActive(true);
            currentGamePlayPanel = gamePlayPanel8;
            ChangeImageRow();
        }
        );
        level = 1;
    }

    public void ChangeImageRow()
    {

        for (int i = 0; i < GridManager.Instance.imageRow.Count; i++)
        {
            GridManager.Instance.imageRow[i] = currentGamePlayPanel.transform.GetChild(i).GetComponent<DraggableImage>();
        }
    }

    public void End()
    {
        StartCoroutine(Win());
    }

    public IEnumerator Win()
    {
        AudioManager.Instance.PlaySFX("OnWin");
        yield return new WaitForSeconds(1);
        GameManager.Instance.niceMatch.SetActive(false);
        endPanel.SetActive(true);
        endPanel.GetComponent<CanvasGroupAnimator>().TriggerAnimate();
        end = true;
    }

    public IEnumerator Fail()
    {
        if (!end)
        {
            AudioManager.Instance.PlaySFX("OnFail");
            snake.gameObject.SetActive(true);
            AudioManager.Instance.PlaySFX("OnChomp");
            yield return new WaitForSeconds(1);
            GameManager.Instance.niceMatch.SetActive(false);
            failPanel.SetActive(true);
            failPanel.GetComponent<CanvasGroupAnimator>().TriggerAnimate();
            end = true;
        }
    }

    public IEnumerator End2()
    {
        yield return new WaitForSeconds(1);
        endPanel2.SetActive(true);
        endPanel2.GetComponent<CanvasGroupAnimator>().TriggerAnimate();
    }


    private IEnumerator DestroyHandObj()
    {
        yield return new WaitForSeconds(1f);
        Destroy(hand.gameObject);
    }

    public void CTAClicked()
    {
        Luna.Unity.Playable.InstallFullGame("https://apps.apple.com/ph/app/kitchen-masters/id6474870266", "https://play.google.com/store/apps/details?id=com.bigger.kitchenmasters");
        Debug.Log("CTA Clicked");
        StartCoroutine(GameManager.Instance.End2());
    }

    public void ChangeState(GameState newState)
    {
        CurrentState = newState;

        switch (newState)
        {
            case GameState.MainMenu:
                Time.timeScale = 1f;
                break;
            case GameState.Playing:
                Time.timeScale = 1f;
                break;
            case GameState.Paused:
                Time.timeScale = 0f;
                break;
            case GameState.GameOver:
                Time.timeScale = 1f;
                break;
        }

        Debug.Log("Game State changed to: " + newState);
    }
    public void RestartGame()
    {
        SceneManager.LoadScene(SceneManager.GetActiveScene().name);
        ChangeState(GameState.Playing);
    }

    public void StartGame()
    {
        Debug.Log("asdfsfdsdf");
        StartMusic();
        mainCanvas.gameObject.SetActive(false);
        gamePlayCanvas.SetActive(true);
        gamePlayCanvas.GetComponent<CanvasGroupAnimator>().TriggerAnimate();
        AudioManager.Instance.PlaySFX("OnWater");
        AudioManager.Instance.PlaySFX("OnHiss");
    }

    public void StartMusic()
    {
        //StartCoroutine(End2());
        AudioManager.Instance.PlayMusic("BGM");
    }
}