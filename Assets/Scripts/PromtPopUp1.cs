using DG.Tweening;
using UnityEngine;

public class PromtPopUp1 : MonoBehaviour
{
    public bool DestroyGameObject;
    // Start is called before the first frame update
    void OnEnable()
    {
        // Start small and invisible
        transform.localScale = Vector3.zero;
        // Animate to full scale and full opacity
        Sequence s = DOTween.Sequence();
        s.Append(transform.DOScale(Vector3.one, 1f).SetEase(Ease.OutBack))
        .AppendInterval(2f)
        .OnComplete(() => {
            if (DestroyGameObject)
                this.gameObject.SetActive(false);
        });
    }
}
