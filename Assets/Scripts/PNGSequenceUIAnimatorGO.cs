using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

public class PNGSequenceUIAnimatorGO : MonoBehaviour
{
    public GameObject[] frames;
    public float frameRate = 10f;

    private Image image;
    private int currentFrame;
    private float timer;
    public int imgNum;


    // Start is called before the first frame update
    void Start()
    {
        image = GetComponent<Image>();
    }

    // Update is called once per frame
    void Update()
    {
        if (frames.Length == 0) return;
        timer += Time.deltaTime;
        if(timer >= 1f / frameRate)
        {
            if(imgNum == 6)
            {
                imgNum = 0;
            }
            currentFrame = (currentFrame + 1) % frames.Length;
            
            StartCoroutine(ShowFog());
            
            timer = 0f;
        }
    }

    public IEnumerator ShowFog()
    {
        yield return new WaitForSeconds(1);
        foreach (var frame in frames)
        {
            frame.SetActive(false);
        }
        frames[imgNum].gameObject.SetActive(true);
        imgNum++;
    }
}
