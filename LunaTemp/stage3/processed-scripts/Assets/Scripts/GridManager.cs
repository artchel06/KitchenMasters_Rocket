using System.Collections;
using System.Collections.Generic;
using DG.Tweening;
using UnityEngine;

public class GridManager : MonoBehaviour
{
    public List<DraggableImage> imageRow = new List<DraggableImage>();
    // Start is called before the first frame update


    public static GridManager Instance;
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
    void Start()
    {
        
    }

    // Update is called once per frame
    void Update()
    {
        
    }

    public void SwapImages(DraggableImage a, DraggableImage b)
    {
        if (GameManager.Instance.isAnimating) return;
        int indexA = imageRow.IndexOf(a);
        int indexB = imageRow.IndexOf(b);

        if (indexA == indexB) return;

        imageRow[indexA] = b;
        imageRow[indexB] = a;

        Vector3 temp = a.originalPosition;
        GameManager.Instance.isAnimating = true;
        Sequence seq = DOTween.Sequence();
        seq.Join(a.transform.DOMove(b.originalPosition, 0.25f).SetEase(Ease.OutQuad));
        seq.Join(b.transform.DOMove(temp, 0.25f).SetEase(Ease.OutQuad));

        seq.OnComplete(() =>
        {
            GameManager.Instance.isAnimating = false;
        });
    }

    public List<DraggableImage> GetHorizontalMatches()
    {
        List<DraggableImage> matches = new List<DraggableImage>();

        int matchLength = 1;

        for (int i = 1; i < imageRow.Count; i++)
        {
            if (imageRow[i].tileID == imageRow[i - 1].tileID)
            {
                matchLength++;
            }
            else
            {
                if (matchLength >= 3)
                {
                    // Add the previous match
                    for (int j = i - matchLength; j < i; j++)
                        matches.Add(imageRow[j]);
                }
                matchLength = 1;
            }
        }

        // Final check at end of row
        if (matchLength >= 3)
        {
            for (int j = imageRow.Count - matchLength; j < imageRow.Count; j++)
                matches.Add(imageRow[j]);
        }

        return matches;
    }


}
