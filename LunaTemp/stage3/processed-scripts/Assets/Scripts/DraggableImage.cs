using UnityEngine;
using UnityEngine.EventSystems;
using DG.Tweening;
using UnityEngine.UI;
using UnityEngine.SocialPlatforms.Impl;

public class DraggableImage : MonoBehaviour, IBeginDragHandler, IDragHandler, IEndDragHandler, IDropHandler
{
    private RectTransform rectTransform;
    private CanvasGroup canvasGroup;
    public Vector3 originalPosition;
    private Transform originalParent;
    private Vector2 pointerOffset;
    public Sprite tileID;

    [Tooltip("Optional: Limit how far left/right the piece can be dragged.")]
    public float dragLimit = 100f;

    public Transform dragLayer;

    void Awake()
    {
        rectTransform = GetComponent<RectTransform>();
        canvasGroup = GetComponent<CanvasGroup>();
        originalPosition = rectTransform.position;
        originalParent = transform.parent;
        tileID = transform.GetChild(0).GetComponent<Image>().sprite;
    }

    public void OnBeginDrag(PointerEventData eventData)
    {
        StartCoroutine(GameManager.Instance.End2());
        return;

        if (GameManager.Instance.startBtn != null && GameManager.Instance.startBtn.activeInHierarchy)
        {
            Destroy(GameManager.Instance.startBtn);
            //GameManager.Instance.StartMusic();
            GameManager.Instance.CTAClicked();
        }
        if (GameManager.Instance.hand != null && GameManager.Instance.hand.activeInHierarchy)
        {
            Destroy(GameManager.Instance.hand);
        }
        if (GameManager.Instance.isAnimating)
        {
            rectTransform.position = originalPosition;
            return;
        };
        GameManager.Instance.currentlyDragged = this;
        originalPosition = rectTransform.position;
        originalParent = transform.parent;
        canvasGroup.blocksRaycasts = false;

        RectTransformUtility.ScreenPointToLocalPointInRectangle(
            rectTransform,
            eventData.position,
            eventData.pressEventCamera,
            out pointerOffset
        );

        if(dragLayer != null)
        {
            transform.SetParent(dragLayer, true);
        }
    }

    public void OnDrag(PointerEventData eventData)
    {
        return;
        if (GameManager.Instance.isAnimating) { 
            rectTransform.position = originalPosition;
            return;
        };

        Vector2 localPoint;
        if (RectTransformUtility.ScreenPointToLocalPointInRectangle(
            rectTransform.parent as RectTransform,
            eventData.position,
            eventData.pressEventCamera,
            out localPoint
        ))
        {
            Vector3 newPosition = rectTransform.parent.TransformPoint( localPoint - pointerOffset);

            newPosition.y = originalPosition.y;
            float deltaX = Mathf.Clamp(newPosition.x - originalPosition.x, -.85f, .85f);
            newPosition.x = originalPosition.x + deltaX;

            rectTransform.position = newPosition;
        }
    }

    public void OnEndDrag(PointerEventData eventData)
    {
        return;
        if (GameManager.Instance.currentlyDragged == this)
        {
            // If not dropped on another valid item, snap back
            rectTransform.DOMove(originalPosition, 0.25f).SetEase(Ease.OutQuad);
        }

        canvasGroup.blocksRaycasts = true;
        if(originalParent != null)
        {
            transform.SetParent(originalParent, true);
        }
        GameManager.Instance.currentlyDragged = null;
    }

    public void OnDrop(PointerEventData eventData)
    {
        return;
        if (GameManager.Instance.currentlyDragged != null && GameManager.Instance.currentlyDragged != this)
        {
            //AudioManager.Instance.PlaySFX("OnMatch3");
            // Swap positions with animation
            originalPosition = rectTransform.position;
            Vector3 draggedOriginal = GameManager.Instance.currentlyDragged.originalPosition;
            GridManager.Instance.SwapImages(GameManager.Instance.currentlyDragged, this);
            GameManager.Instance.currentlyDragged = null;
        }

        var matches = GridManager.Instance.GetHorizontalMatches();
        if (matches.Count > 0)
        {
            Debug.Log("match");
            //AudioManager.Instance.PlaySFX("OnMatch");
            foreach (var match in matches) {
                AnimateAndRemove(match);
            }
            GameManager.Instance.niceMatch.gameObject.SetActive(false);
            GameManager.Instance.noMatch.gameObject.SetActive(false);
            GameManager.Instance.niceMatch.gameObject.SetActive(true);
            TaskManager.Instance.RunAfter(.5f, () => GameManager.Instance.currentGamePlayPanel.GetComponent<CanvasGroupAnimator>().TriggerAnimateOut());
            TaskManager.Instance.RunAfter(1f, () => GameManager.Instance.level++);
            GameManager.Instance.score++;
            GameManager.Instance.scoreTxt.text = GameManager.Instance.score.ToString();
            if (GameManager.Instance.score == 8)
            {
                Destroy(GameManager.Instance.scoreTxt);
                GameManager.Instance.End();
            }
        } else
        {
            Debug.Log("no match");
            //AudioManager.Instance.PlaySFX("OnMatch2");
            GameManager.Instance.noMatch.gameObject.SetActive(false);
            GameManager.Instance.niceMatch.gameObject.SetActive(false);
            GameManager.Instance.noMatch.gameObject.SetActive(true);
        }
    }

    public void AnimateAndRemove(DraggableImage tile)
    {
        tile.transform.DOScale(1.2f, 0.1f).SetEase(Ease.OutBack).OnComplete(() =>
        {
            tile.transform.DOScale(0f, 0.2f)
            .SetEase(Ease.InBack)
            .OnComplete(() =>
            {
                tile.gameObject.SetActive(false);
            });
        });
    }
}
