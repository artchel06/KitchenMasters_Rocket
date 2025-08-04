using UnityEngine;
using UnityEngine.UI;
using System.Collections;

public class SliderGrower : MonoBehaviour
{
    [Header("Slider to Animate")]
    public Slider slider;

    [Header("Animation Settings")]
    public float duration = 30f;

    [Header("Optional: Play on Start")]
    public bool playOnStart = true;

    private float timer;
    private bool isRunning = false;

    private void Start()
    {
        if (playOnStart)
            StartGrow();
    }

    public void StartGrow()
    {
        if (isRunning || slider == null) return;

        slider.value = 0f;
        timer = 0f;
        isRunning = true;
        StartCoroutine(GrowSliderCoroutine());
    }

    public void AddTime(float extraSeconds)
    {
        timer += extraSeconds;
        timer = Mathf.Clamp(timer, 0f, duration); // prevent overflow
    }

    private IEnumerator GrowSliderCoroutine()
    {
        while (timer < duration)
        {
            timer += Time.deltaTime;
            slider.value = Mathf.Clamp01(timer / duration);
            yield return null;
        }

        slider.value = 1f;
        Debug.Log("end");
        StartCoroutine(GameManager.Instance.Fail());
        GameManager.Instance.end = true;
        isRunning = false;
    }
}

